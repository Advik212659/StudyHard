// The offline Study Buddy. Answers are assembled from the local knowledge bank
// and the local solver, so the tutor works with no network, no API key and no
// server. If a student adds their own API key in Settings, that is used first
// and the local engine takes over the moment it fails.

import { BOARD_TIPS, GUIDES, findGuides, guidesForSubject, normaliseSubject } from "./bank";
import { solveProblem } from "./solver";
import { buildQuestions, cardsFromSubject } from "./quiz";

function profileOf(user) {
  const board = user?.board || "CBSE";
  const subjects = Array.isArray(user?.subjects) && user.subjects.length ? user.subjects : ["Mathematics", "Science"];
  return {
    className: user?.class_level || "Class 10",
    board,
    subjects,
    tip: BOARD_TIPS[board] || BOARD_TIPS.CBSE,
  };
}

function bullets(lines) {
  return lines.map((line) => `• ${line}`).join("\n");
}

function explainEntry(entry, profile) {
  return [
    `${entry.topic} · ${profile.className} ${profile.board}`,
    "",
    entry.points[0],
    "",
    "Key points",
    bullets(entry.points.slice(1).length ? entry.points.slice(1) : entry.points),
    "",
    `Rule to remember: ${entry.rule}`,
    "",
    `Exam tip (${profile.board})`,
    profile.tip,
    "",
    `Try this next: explain ${entry.topic} in your own words in three sentences, then check it against the key points above.`,
  ].join("\n");
}

function methodAnswer(question, profile) {
  const topics = profile.subjects
    .map((subject) => {
      const entries = guidesForSubject(subject);
      return entries.length ? `${normaliseSubject(subject)}: ${entries.slice(0, 3).map((entry) => entry.topic).join(", ")}` : null;
    })
    .filter(Boolean);

  return [
    "Let's build the answer together.",
    "",
    `You asked: “${question.trim().slice(0, 160)}”`,
    "",
    "How to approach it",
    "1. Name the concept in one line, using your textbook's definition.",
    "2. Write the formula, law or rule that applies, before any numbers.",
    "3. Substitute the given values and solve one step per line.",
    "4. Close with the result and its unit, plus one line on what it means.",
    "",
    `Exam tip (${profile.board})`,
    profile.tip,
    "",
    "To make my next answer exact, name the chapter — for example “Class 10 Science: Life Processes” or “Class 9 Maths: Polynomials”.",
    topics.length ? `\nTopics I already know from your syllabus\n${bullets(topics)}` : "",
  ]
    .join("\n")
    .trim();
}

function revisionSheet(topic, profile) {
  const matches = findGuides(topic || "", profile.subjects);
  const entries = matches.length ? matches.slice(0, 3) : profile.subjects.flatMap((subject) => guidesForSubject(subject).slice(0, 2));
  if (!entries.length) return methodAnswer(topic || "my whole syllabus", profile);

  const sections = entries.map((entry) =>
    [entry.topic, bullets(entry.points), `Rule: ${entry.rule}`].join("\n"),
  );

  return [
    `Revision sheet · ${profile.className} ${profile.board}`,
    "",
    sections.join("\n\n"),
    "",
    `How to revise this in ${profile.className}`,
    "• Read one section, close the book, then write its three key points from memory.",
    "• Turn each rule into a flashcard and review it after 1 day, 3 days and 7 days.",
    "• Finish with five practice questions from your workbook.",
    "",
    `Exam tip (${profile.board})`,
    profile.tip,
  ].join("\n");
}

function quizAnswer(question, profile) {
  const matches = findGuides(question, profile.subjects);
  const subject = matches[0]?.subject || normaliseSubject(profile.subjects[0]);
  const chapter = matches[0]?.topic || "";
  const questions = buildQuestions({ subject, chapter, count: 3, difficulty: "medium", subjects: profile.subjects });

  const lines = questions.map((item, index) => {
    const options = item.options.map((option, optionIndex) => `   ${"abcd"[optionIndex]}) ${option}`).join("\n");
    return `${index + 1}. ${item.question}\n${options}`;
  });
  const answers = questions.map((item, index) => `${index + 1}-${"abcd"[item.answer_index]}`).join(", ");

  return [
    `Quick quiz · ${chapter || subject}`,
    "",
    lines.join("\n\n"),
    "",
    `Answers: ${answers}`,
    "",
    "Check your answers, then ask me to explain any question you got wrong.",
  ].join("\n");
}

function greetingAnswer(profile) {
  return [
    `Hi! I'm your Study Buddy for ${profile.className} ${profile.board}.`,
    "",
    "Ask me any doubt from your syllabus and I will:",
    bullets([
      "explain a concept with the points your board expects",
      "solve maths and science problems step by step",
      "build a quick quiz or a revision sheet for a chapter",
    ]),
    "",
    `Your subjects: ${profile.subjects.join(", ")}.`,
    "",
    "Try: “Solve 3x + 5 = 20” or “Explain photosynthesis for Class 10”.",
  ].join("\n");
}

export function localReply({ message, user }) {
  const profile = profileOf(user);
  const text = String(message || "").trim();
  const lower = text.toLowerCase();

  if (/^(hi|hello|hey|namaste|good (morning|afternoon|evening))\b/.test(lower) && text.length < 40) {
    return greetingAnswer(profile);
  }
  if (/^(thanks|thank you|thx)\b/.test(lower)) {
    return "Anytime. Pick the next chapter you want to revise, or ask me to quiz you on what we just covered.";
  }
  if (/\b(quiz|test me|practice questions)\b/.test(lower)) {
    return quizAnswer(text, profile);
  }
  if (/\b(summar|revision sheet|revise|important points)\b/.test(lower)) {
    return revisionSheet(text, profile);
  }

  const solved = solveProblem(text);
  if (solved) {
    return [
      `Solved · ${solved.title}`,
      "",
      solved.steps.map((step, index) => `${index + 1}. ${step}`).join("\n"),
      "",
      `Answer: ${solved.answer}`,
      "",
      `Exam tip (${profile.board})`,
      profile.tip,
    ].join("\n");
  }

  const matches = findGuides(text, profile.subjects);
  if (matches.length) {
    const [best, second] = matches;
    const extra =
      second && second.subject !== best.subject
        ? `\n\nRelated topic you may also need: ${second.topic} (${second.subject}) — ${second.points[0]}`
        : "";
    return explainEntry(best, profile) + extra;
  }

  return methodAnswer(text, profile);
}

async function remoteReply({ message, user, history }) {
  const key = user?.api_key;
  if (!key) return null;
  const base = String(user.api_base_url || "https://api.openai.com/v1").replace(/\/+$/, "");
  const profile = profileOf(user);
  try {
    const response = await fetch(`${base}/chat/completions`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${key}` },
      body: JSON.stringify({
        model: user.api_model || "gpt-4o-mini",
        temperature: 0.4,
        messages: [
          {
            role: "system",
            content: `You are the Study Buddy inside StudyHard, a patient tutor for Indian school students. The student is in ${profile.className} following the ${profile.board} board. Their subjects are ${profile.subjects.join(", ")}. Use simple language, short paragraphs, step-by-step working for problems, and keep answers under 220 words.`,
          },
          ...(Array.isArray(history) ? history.slice(-8).map((item) => ({ role: item.role, content: item.content })) : []),
          { role: "user", content: message },
        ],
      }),
    });
    if (!response.ok) return null;
    const data = await response.json();
    const text = data?.choices?.[0]?.message?.content;
    return typeof text === "string" && text.trim() ? text.trim() : null;
  } catch (err) {
    return null;
  }
}

export async function tutorReply({ message, user, history = [] }) {
  const remote = await remoteReply({ message, user, history });
  return remote || localReply({ message, user });
}

export function tutorQuiz({ subject, chapter, count = 5, difficulty = "medium", user }) {
  const profile = profileOf(user);
  const chosen = subject || profile.subjects[0];
  const questions = buildQuestions({
    subject: chosen,
    chapter,
    count,
    difficulty,
    subjects: profile.subjects,
  });
  return { questions, subject: normaliseSubject(chosen) };
}

export function tutorSummary({ text, subject }) {
  const sentences = String(text || "")
    .split(/(?<=[.!?])\s+/)
    .map((sentence) => sentence.trim())
    .filter((sentence) => sentence.length > 20);

  if (sentences.length === 0) {
    return "Add a little more to this note (at least two full sentences) and I will summarise it for you.";
  }

  const scored = sentences.map((sentence, index) => ({
    sentence,
    index,
    score:
      Math.min(sentence.length, 160) +
      (/(because|therefore|hence|means|defined|formula|law|rule|important)/i.test(sentence) ? 45 : 0),
  }));

  const top = scored
    .slice()
    .sort((a, b) => b.score - a.score)
    .slice(0, 5)
    .sort((a, b) => a.index - b.index);

  return [
    subject ? `Revision summary · ${subject}` : "Revision summary",
    "",
    bullets(top.map((item) => item.sentence)),
    "",
    `Remember this: ${top.slice().sort((a, b) => b.score - a.score)[0].sentence}`,
  ].join("\n");
}

export function tutorFlashcards({ subject, chapter, count = 6, notes = "" }) {
  return cardsFromSubject({ subject, chapter, count, notes });
}

export const tutorTopics = GUIDES;