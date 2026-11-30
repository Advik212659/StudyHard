// Question generator for the offline tutor. Every question is built from real
// numbers or from the knowledge bank, so answers and explanations are always
// correct — nothing is invented at run time.

import { GUIDES, allPoints, allRules, findGuides, guidesForSubject, normaliseSubject } from "./bank";
import { tidy } from "./solver";

function shuffle(list) {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function uniqueOptions(correct, pool, target = 4) {
  const options = [correct];
  const candidates = shuffle(pool.filter((item) => item && item !== correct));
  for (const candidate of candidates) {
    if (options.length >= target) break;
    if (!options.includes(candidate)) options.push(candidate);
  }
  const shuffled = shuffle(options);
  return { options: shuffled, answer_index: shuffled.indexOf(correct) };
}

const RANGES = {
  easy: { max: 20, ops: ["+", "-"] },
  medium: { max: 15, ops: ["+", "-", "*"] },
  hard: { max: 25, ops: ["+", "-", "*"] },
};

function arithmeticQuestion(difficulty) {
  const range = RANGES[difficulty] || RANGES.medium;
  const op = range.ops[Math.floor(Math.random() * range.ops.length)];
  const a = 2 + Math.floor(Math.random() * range.max);
  const b = 2 + Math.floor(Math.random() * range.max);
  let answer;
  let question;
  if (op === "+") {
    answer = a + b;
    question = `What is ${a} + ${b}?`;
  } else if (op === "-") {
    const high = Math.max(a, b);
    const low = Math.min(a, b);
    answer = high - low;
    question = `What is ${high} − ${low}?`;
  } else {
    answer = a * b;
    question = `What is ${a} × ${b}?`;
  }
  const spread = Math.max(2, Math.round(Math.abs(answer) * 0.2));
  const wrong = [answer + spread, Math.max(0, answer - spread - 1), answer + spread + 3].map((value) => String(value));
  const { options, answer_index } = uniqueOptions(String(answer), wrong);
  return {
    question,
    options,
    answer_index,
    explanation: `${question.replace("?", "")} = ${tidy(answer)}. Check by working from the units digit upwards.`,
  };
}

function algebraQuestion(difficulty) {
  const coef = difficulty === "hard" ? 3 + Math.floor(Math.random() * 5) : 2 + Math.floor(Math.random() * 4);
  const x = 1 + Math.floor(Math.random() * 9);
  const constant = 1 + Math.floor(Math.random() * 12);
  const right = coef * x + constant;
  const { options, answer_index } = uniqueOptions(
    String(x),
    [x + 1, x - 1, x + 2, x + 3].filter((value) => value > 0).map((value) => String(value)),
  );
  return {
    question: `If ${coef}x + ${constant} = ${right}, what is x?`,
    options,
    answer_index,
    explanation: `Subtract ${constant} from both sides: ${coef}x = ${right - constant}. Divide by ${coef}: x = ${x}.`,
  };
}

function conceptQuestion(entry, points, rules) {
  const correct = entry.points[Math.floor(Math.random() * entry.points.length)];
  const { options, answer_index } = uniqueOptions(correct, points.filter((point) => !entry.points.includes(point)));
  return {
    question: `Which of these is correct about ${entry.topic}?`,
    options,
    answer_index,
    explanation: `${entry.topic}: ${correct}`,
  };
}

function ruleQuestion(entry, rules) {
  const { options, answer_index } = uniqueOptions(entry.rule, rules.filter((rule) => rule !== entry.rule));
  return {
    question: `Which rule or formula belongs to ${entry.topic}?`,
    options,
    answer_index,
    explanation: `${entry.topic} → ${entry.rule}. ${entry.tip}`,
  };
}

export function buildQuestions({ subject, chapter, count = 5, difficulty = "medium", subjects = [] } = {}) {
  const name = normaliseSubject(subject || subjects[0] || "Mathematics");
  let pool = guidesForSubject(name);
  if (!pool.length) {
    const preferred = subjects.map(normaliseSubject);
    pool = GUIDES.filter((entry) => preferred.includes(entry.subject));
  }
  if (!pool.length) pool = GUIDES;

  const chapterMatches = chapter ? findGuides(chapter, [name]) : [];
  const ordered = [...chapterMatches.filter((entry) => pool.includes(entry)), ...pool.filter((entry) => !chapterMatches.includes(entry))];

  const points = allPoints();
  const rules = allRules();
  const questions = [];
  let cycle = 0;

  while (questions.length < count) {
    const entry = ordered[cycle % ordered.length];
    const useArithmetic = name === "Mathematics" && questions.length % 2 === 0;
    if (useArithmetic) questions.push(Math.random() > 0.5 ? arithmeticQuestion(difficulty) : algebraQuestion(difficulty));
    else if (cycle % 3 === 1) questions.push(ruleQuestion(entry, rules));
    else questions.push(conceptQuestion(entry, points, rules));
    cycle += 1;
    if (cycle > count * 6) break;
  }

  return questions.slice(0, count);
}

export function cardsFromSubject({ subject, chapter, count = 6, notes = "" } = {}) {
  const cards = [];
  const sentences = String(notes || "")
    .split(/(?<=[.!?])\s+/)
    .map((sentence) => sentence.trim())
    .filter((sentence) => sentence.length > 25);

  sentences.slice(0, count).forEach((sentence) => {
    const words = sentence.split(/\s+/);
    const key = words.reduce((longest, word) => (word.length > longest.length ? word : longest), "");
    const masked = sentence.replace(key, "______");
    cards.push({ front: `Fill in the blank: ${masked}`, back: key.replace(/[.,;:]$/, "") });
  });

  if (cards.length < count) {
    const pool = guidesForSubject(subject);
    const entries = (chapter ? findGuides(chapter, [subject]).filter((entry) => pool.includes(entry)) : []).concat(pool);
    entries.slice(0, count - cards.length).forEach((entry) => {
      cards.push({ front: `What are the key points of ${entry.topic}?`, back: entry.points.join(" ") });
    });
  }

  if (!cards.length) {
    GUIDES.slice(0, count).forEach((entry) => {
      cards.push({ front: `What are the key points of ${entry.topic}?`, back: entry.points.join(" ") });
    });
  }

  return cards.slice(0, count);
}