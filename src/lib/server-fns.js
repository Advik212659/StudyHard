// Study actions, now plain browser functions. The tutor, quiz builder, note
// summariser, flashcard generator and checkout all run locally — no server
// function, no API key, no network. Return shapes are unchanged so the screens
// that call them did not need rewriting.

import { base44 } from "@/api/base44Client";
import { FREE_DAILY_LIMIT } from "@/lib/study";
import { tutorFlashcards, tutorQuiz, tutorReply, tutorSummary } from "@/lib/tutor";

function startOfToday() {
  const date = new Date();
  date.setHours(0, 0, 0, 0);
  return date.toISOString();
}

async function activeSubscription() {
  const result = await base44.entities.Subscription.filter({ status: "active" });
  return (result?.items || [])[0] || null;
}

async function readUsage() {
  const subscription = await activeSubscription();
  const pro = !!subscription;
  if (pro) return { pro, used: 0, remaining: null };
  const used = await base44.entities.ChatMessage.count({ role: "user", created_date: { $gte: startOfToday() } });
  return { pro, used, remaining: Math.max(0, FREE_DAILY_LIMIT - used) };
}

export async function buddyReply({ message, history = [] } = {}) {
  const user = await base44.auth.me();
  const usage = await readUsage();
  if (!usage.pro && usage.remaining <= 0) {
    return { limited: true, pro: false, remaining: 0 };
  }

  const reply = await tutorReply({ message, user, history });

  await base44.entities.ChatMessage.bulkCreate([
    { role: "user", content: message, kind: "chat" },
    { role: "assistant", content: reply, kind: "chat" },
  ]);

  return { reply, pro: usage.pro, remaining: usage.pro ? null : Math.max(0, usage.remaining - 1) };
}

export async function makeQuiz({ subject, chapter, count = 5, difficulty = "medium" } = {}) {
  const user = await base44.auth.me();
  const usage = await readUsage();
  if (!usage.pro && usage.remaining <= 0) return { limited: true, pro: false, remaining: 0 };

  const result = tutorQuiz({ subject, chapter, count, difficulty, user });

  await base44.entities.ChatMessage.bulkCreate([
    {
      role: "user",
      content: `Generate a ${count}-question quiz on ${result.subject}${chapter ? ` (${chapter})` : ""}`,
      kind: "quiz",
    },
    {
      role: "assistant",
      content: `Here is a quick ${difficulty} quiz on ${result.subject}. Try all ${result.questions.length} questions, then check the answers.`,
      kind: "quiz",
    },
  ]);

  return {
    questions: result.questions,
    subject: result.subject,
    pro: usage.pro,
    remaining: usage.pro ? null : Math.max(0, usage.remaining - 1),
  };
}

export async function summarizeNote({ text, subject } = {}) {
  await base44.auth.me();
  const subscription = await activeSubscription();
  if (!subscription) return { proRequired: true };
  return { summary: tutorSummary({ text, subject }) };
}

export async function makeFlashcards({ subject, chapter, count = 6, notes = "" } = {}) {
  await base44.auth.me();
  const subscription = await activeSubscription();
  if (!subscription) return { proRequired: true };

  const cards = tutorFlashcards({ subject, chapter, count, notes });
  const created = cards.length
    ? await base44.entities.Flashcard.bulkCreate(
        cards.map((card) => ({ front: card.front, back: card.back, subject, chapter: chapter || "", source: "ai" })),
      )
    : [];

  return { cards: created };
}

export async function generateMockTest({ subject, chapter, difficulty = "medium" } = {}) {
  const user = await base44.auth.me();
  const subscription = await activeSubscription();
  if (!subscription) return { proRequired: true };

  const result = tutorQuiz({ subject, chapter, count: 8, difficulty, user });

  const test = await base44.entities.MockTest.create({
    title: `${subject} · ${chapter}`,
    subject,
    chapter,
    difficulty,
    questions: result.questions,
    total: result.questions.length,
    status: "ready",
  });

  return { test };
}

export async function upgradeToPro({ method = "upi" } = {}) {
  await base44.auth.me();
  const now = new Date();
  const renews = new Date(now.getTime());
  renews.setMonth(renews.getMonth() + 1);

  const subscription = await base44.entities.Subscription.create({
    plan: "pro",
    amount: 300,
    currency: "INR",
    method,
    status: "active",
    started_at: now.toISOString(),
    renews_at: renews.toISOString(),
    reference: `SHD${Math.random().toString(36).slice(2, 8).toUpperCase()}`,
  });

  return { subscription };
}