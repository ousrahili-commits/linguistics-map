// Pure logic shared by the browser (app.js) and Node tests.
const KEY = 'ling.v2';

export function createStore(storage) {
  let data = {};
  try { data = JSON.parse(storage?.getItem(KEY) || '{}') || {}; } catch { data = {}; }
  const save = () => { try { storage?.setItem(KEY, JSON.stringify(data)); } catch { /* storage blocked: keep in memory */ } };
  const rec = id => (data[id] ??= {});
  return {
    get: id => ({ done: false, score: null, ...data[id] }),
    markDone(id) { rec(id).done = true; save(); },
    quizScore(id, score) { const r = rec(id); r.score = Math.max(score, r.score ?? 0); save(); },
    all: () => ({ ...data }),
  };
}

export function gradeQuiz(quiz, picks) {
  const results = quiz.map((q, i) => ({ correct: picks[i] === q.answer, why: q.why }));
  return { score: results.filter(r => r.correct).length, total: quiz.length, results };
}

export function partProgress(part, store) {
  return { done: part.lessons.filter(id => store.get(id).done).length, total: part.lessons.length };
}
