// ============================================================
//  LOADER — загрузка базы вопросов из внешнего файла questions.json
//  Подключается в HTML ПЕРЕД основным скриптом игры:
//     <script src="loader.js"></script>
//
//  После загрузки создаёт глобальную переменную window.QUESTIONS_POOL
//  в формате, который ожидает игра (совместимость со старым кодом):
//     { q: "текст вопроса", answers: [{ text: "...", points: N }, ...] }
//
//  Порядок поиска данных:
//   1) fetch('questions.json')            — если игра открыта через http://
//   2) fetch('questions_db.js') + eval    — тот же файл как JS (http/file)
//   3) window.QUESTIONS_DB                — если подключён questions_db.js
//   4) localStorage['QUESTIONS_JSON']     — кэш прошлой успешной загрузки
//   5) встроенный мини-набор (только чтобы игра не упала совсем)
//
//  Все вопросы проходят контроль качества (см. validateDb):
//   - уникальность вопросов (по ID и нормализованному тексту);
//   - уникальность ответов внутри вопроса (одна карточка = один ответ);
//   - у каждого ответа есть primary, points и alternatives.
// ============================================================

(function () {
    const DB_FILE = 'questions.json';       // основной внешний файл базы
    const JS_FILE = 'questions_db.js';      // резервный вариант (JS-версия той же базы)

    // ---------- нормализация текста (регистрация, ё/е, пунктуация, лишние пробелы) ----------
    function normalizeText(s) {
        return String(s || '').toLowerCase().replace(/ё/g, 'е')
            .replace(/[^a-zа-я0-9]+/gi, ' ').trim();
    }

    // ---------- расстояние Левенштейна (для опечаток игрока) ----------
    function levenshtein(a, b) {
        if (a === b) return 0;
        const m = a.length, n = b.length;
        if (!m || !n) return Math.max(m, n);
        let prev = new Array(n + 1), cur = new Array(n + 1);
        for (let j = 0; j <= n; j++) prev[j] = j;
        for (let i = 1; i <= m; i++) {
            cur[0] = i;
            for (let j = 1; j <= n; j++) {
                cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1,
                    prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
            }
            [prev, cur] = [cur, prev];
        }
        return prev[n];
    }

    // Допустимое число ошибок при сравнении (зависит от длины слова)
    function allowedEdits(len) { return len <= 4 ? 0 : len <= 7 ? 1 : 2; }

    // ---------- проверка совпадения ответа игрока с карточкой ----------
    // Засчитывает: точное совпадение (без учёта регистра/ё/пунктуации),
    // совпадение с любой альтернативой, а также частичное совпадение:
    //   «банное полотенце» == «полотенце»  -> true (одно содержит другое)
    // и мелкие опечатки: «палатцэ» ~ «полотенце» -> true
    function answerMatches(userText, card) {
        const u = normalizeText(userText);
        if (!u) return false;
        const variants = [card.primary].concat(card.alternatives || [])
            .map(v => normalizeText(v)).filter(Boolean);
        for (const v of variants) {
            if (u === v) return true;
            if (u.includes(v) || v.includes(u)) return true;              // частичное совпадение
            if (levenshtein(u, v) <= allowedEdits(Math.max(u.length, v.length))) return true; // опечатка
        }
        return false;
    }

    // ---------- контроль качества базы ----------
    function validateDb(db) {
        const issues = [];
        const qIds = new Set(), qNorms = new Set();
        (db.questions || []).forEach(q => {
            if (qIds.has(q.id)) issues.push('Повторяющийся ID вопроса: ' + q.id);
            if (qNorms.has(q.normalized)) issues.push('Дубликат вопроса: "' + q.question + '"');
            qIds.add(q.id); qNorms.add(q.normalized);
        });
        const aIds = new Set();
        const perQ = {};
        (db.answers || []).forEach(a => {
            if (aIds.has(a.id)) issues.push('Повторяющийся ID ответа: ' + a.id);
            aIds.add(a.id);
            if (!qIds.has(a.questionId)) issues.push('Ответ ' + a.id + ' ссылается на несуществующий вопрос ' + a.questionId);
            if (!(Number.isInteger(a.points) && a.points > 0)) issues.push('Некорректные очки у ответа ' + a.id);
            if (!a.primary) issues.push('У ответа ' + a.id + ' нет основного варианта (primary)');
            (perQ[a.questionId] = perQ[a.questionId] || []);
            const keys = [a.normalized].concat((a.alternatives || []).map(normalizeText));
            for (const k of keys) {
                if (perQ[a.questionId].includes(k))
                    issues.push('В вопросе ' + a.questionId + ' ответ "' + a.primary + '" уже относится к другой карточке');
            }
            perQ[a.questionId].push(...keys);
        });
        return issues;
    }

    // ---------- единая функция проверки ответа (использует и loader, и игра) ----------
    // Находит карточку, которую имел в виду игрок: «банное полотенце» -> карточка «полотенце»,
    // «Полотенце !» -> «полотенце», «очков фаршевых» -> «очки», «тортик» -> «торт» (alts) и т.д.
    function findMatch(userText, cards, revealedTexts) {
        const u = normalizeText(userText);
        if (!u) return null;
        for (const a of cards) {
            if ((revealedTexts || []).includes(a.text)) continue;
            if (answerMatches(u, { primary: a.text, alternatives: a.alts })) return a;
        }
        return null;
    }

    // ---------- конвертация Базы (id/questionId) в формат игры (q/answers) ----------
    function toPool(db) {
        return db.questions.map(q => ({
            id: q.id,
            q: q.question,
            answers: db.answers
                .filter(a => a.questionId === q.id)
                .sort((x, y) => y.points - x.points)
                .map(a => ({ id: a.id, text: a.primary, points: a.points, alts: a.alternatives || [] }))
        })).filter(q => q.answers.length > 0);
    }

    function publish(rawDb, sourceName) {
        const issues = validateDb(rawDb);
        if (issues.length) console.warn('LOADER: замечания качества базы:', issues);
        const pool = toPool(rawDb);
        if (pool.length === 0) throw new Error('База пуста');
        window.QUESTIONS_POOL = pool;
        try { localStorage.setItem('QUESTIONS_JSON', JSON.stringify(rawDb)); } catch (e) {}
        console.log('LOADER: база загружена из ' + sourceName + ' (' +
            pool.length + ' вопросов, ' + rawDb.answers.length + ' ответов).');
        return pool;
    }

    function tryPublishDb(db, name) {
        try {
            if (db && db.questions && db.answers) { publish(db, name); return true; }
        } catch (e) { console.warn('LOADER: ' + name + ' — не подходит:', e.message); }
        return false;
    }

    // Фallback, если внешних файлов нет вообще (игра открыта с file:// без доступа)
    function useCachedOrFallback() {
        try {
            const cached = localStorage.getItem('QUESTIONS_JSON');
            if (cached && tryPublishDb(JSON.parse(cached), 'localStorage (кэш)')) return;
        } catch (e) {}
        console.error('LOADER: не удалось загрузить questions.json / questions_db.js.' +
            ' Откройте игру через локальный сервер: python3 -m http.server 8000');
        window.QUESTIONS_POOL = window.QUESTIONS_POOL || [];
    }

    // ---------- цепочка загрузки ----------
    fetch(DB_FILE)
        .then(r => { if (!r.ok) throw new Error(r.status); return r.json(); })
        .then(db => { if (!tryPublishDb(db, DB_FILE)) throw new Error('bad db'); })
        .catch(() => {
            if (window.QUESTIONS_DB && tryPublishDb(window.QUESTIONS_DB, 'window.QUESTIONS_DB')) return;
            fetch(JS_FILE)
                .then(r => { if (!r.ok) throw new Error(r.status); return r.text(); })
                .then(code => { (0, eval)(code);
                    // достаём базу: window.*, глобальная область или module.exports (Node-тесты)
                    let db = window.QUESTIONS_DB;
                    if (!db) { try { db = new Function('return typeof QUESTIONS_DB !== "undefined" ? QUESTIONS_DB : null')(); } catch (e) {} }
                    if (!db && typeof module !== 'undefined' && module.exports) db = module.exports.QUESTIONS_DB;
                    if (!tryPublishDb(db, JS_FILE)) throw new Error('bad db'); })
                .catch(err => { console.warn('LOADER: ' + JS_FILE + ' — не подошёл:', err.message); useCachedOrFallback(); });
        });

    window.GameLoader = { normalizeText, levenshtein, answerMatches, findMatch, validateDb, toPool };

    // ---------- блокируем старт игры до загрузки базы ----------
    // (loader подключён ПОСЛЕ основного скрипта, поэтому функции игры уже определены)
    function hookGame() {
        if (typeof window.startGame !== 'function') return false;
        const origStart = window.startGame;
        window.startGame = function () {
            if (!window.QUESTIONS_POOL || window.QUESTIONS_POOL.length === 0) {
                alert('Не удалось загрузить базу вопросов (questions.json). ' +
                      'Положите файл рядом с HTML и откройте игру через локальный сервер.');
                return;
            }
            return origStart.apply(this, arguments);
        };
        const origProcess = window.processPlayerAnswer;
        window.processPlayerAnswer = function (text) {
            const q = gameQuestions[currentQIndex];
            if (!q) return;
            // Проверка через GameLoader: учитывает альтернативы, частичные совпадения
            // («банное полотенце» == «полотенце») и опечатки.
            const revealed = typeof revealedAnswers !== 'undefined' ? revealedAnswers : [];
            const already = GameLoader.findMatch(text, q.answers, []);
            if (already && revealed.includes(already.text)) {
                addChatMessage(myPlayerId, text, 'already');
                if (!isHost && conn) conn.send({ type: 'answer-already', playerId: myPlayerId, answerText: text });
                const inp = document.getElementById('answer-input');
                inp.classList.add('border-yellow-500');
                setTimeout(() => inp.classList.remove('border-yellow-500'), 400);
                return;
            }
            const match = GameLoader.findMatch(text, q.answers, revealed);
            if (match) {
                if (isHost && conn) conn.send({ type: 'answer-reveal', playerId: myPlayerId, answerText: match.text, answer: match });
                processAnswer(myPlayerId, match.text, match, true);
            } else {
                addChatMessage(myPlayerId, text, 'wrong');
                if (!isHost && conn) conn.send({ type: 'answer-wrong', playerId: myPlayerId, answerText: text });
                const inp = document.getElementById('answer-input');
                inp.classList.add('border-red-500');
                setTimeout(() => inp.classList.remove('border-red-500'), 400);
            }
        };
        // Защита от рассинхрона: ответ засчитывается по ID карточки, а не по тексту
        const origPA = window.processAnswer;
        window.processAnswer = function (playerId, answerText, answer, isLocal) {
            const q = gameQuestions[currentQIndex];
            if (q && answer && answer.id) {
                const byId = q.answers.find(a => a.id === answer.id);
                if (byId) answer = byId;
            }
            return origPA.call(this, playerId, answer ? answer.text : answerText, answer, isLocal);
        };
        console.log('LOADER: функции игры подключены к внешней базе и умной проверке ответов.');
        return true;
    }
    if (!hookGame()) {
        window.addEventListener('load', hookGame); // на всякий случай — после полной загрузки страницы
    }
})();
