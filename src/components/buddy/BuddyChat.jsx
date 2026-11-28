import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { Sparkles, Send, Lock, Loader2, ArrowUpRight } from "lucide-react";
import { toast } from "sonner";
import { base44 } from "@/api/base44Client";
import { useAuth } from "@/lib/AuthContext";
import usePlan from "@/hooks/usePlan";
import { buddyReply, makeQuiz } from "@/lib/server-fns";
import { FREE_DAILY_LIMIT, firstName } from "@/lib/study";
import QuizCard from "@/components/buddy/QuizCard";

function startOfToday() {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  return d.toISOString();
}

const chips = [
  { label: "Solve step-by-step", value: "Solve step by step: " },
  { label: "Generate 5-min quiz", quiz: true },
  { label: "Summarize chapter", value: "Summarise the most important chapter in my syllabus in 6 easy bullet points." },
];

export default function BuddyChat({ compact = false }) {
  const { user } = useAuth();
  const { isPro } = usePlan();
  const replyFn = useServerFn(buddyReply);
  const quizFn = useServerFn(makeQuiz);

  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [sending, setSending] = useState(false);
  const [remaining, setRemaining] = useState(null);
  const [quiz, setQuiz] = useState(null);
  const bottomRef = useRef(null);

  useEffect(() => {
    let alive = true;
    (async () => {
      const page = await base44.entities.ChatMessage.list({ sort: "-created_date", limit: 30 });
      const items = (page?.items || []).slice().reverse();
      if (alive) setMessages(items.map((m) => ({ role: m.role, content: m.content })));
      const used = await base44.entities.ChatMessage.count({ role: "user", created_date: { $gte: startOfToday() } });
      if (alive) setRemaining(Math.max(0, FREE_DAILY_LIMIT - used));
    })();
    return () => {
      alive = false;
    };
  }, []);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages, sending, quiz]);

  const subjectLine = `${user?.class_level || "Class 10"} ${user?.board || "CBSE"} · ${(user?.subjects || []).slice(0, 2).join(", ") || "All subjects"}`;

  async function send(text) {
    const message = (text ?? input).trim();
    if (!message || sending) return;
    if (!isPro && remaining === 0) return;
    setInput("");
    setSending(true);
    const next = [...messages, { role: "user", content: message }];
    setMessages(next);
    try {
      const res = await replyFn({
        data: {
          message,
          history: next.slice(-10).map((m) => ({ role: m.role, content: m.content })),
        },
      });
      if (res.limited) {
        setRemaining(0);
        setMessages([
          ...next,
          {
            role: "assistant",
            content: "You've used all 10 free messages for today. Upgrade to Pro for unlimited doubts with me — I'll be right here.",
          },
        ]);
        return;
      }
      setMessages([...next, { role: "assistant", content: res.reply }]);
      setRemaining(res.remaining);
    } catch (err) {
      toast.error("The Study Buddy could not reply. Please try again.");
      setMessages(next);
    } finally {
      setSending(false);
    }
  }

  async function startQuiz() {
    if (sending) return;
    if (!isPro && remaining === 0) return;
    setSending(true);
    setQuiz(null);
    try {
      const res = await quizFn({ data: { subject: user?.subjects?.[0], count: 5 } });
      if (res.limited) {
        setRemaining(0);
        setMessages((m) => [...m, { role: "assistant", content: "Your free messages for today are done. Upgrade to Pro to keep practising with me." }]);
        return;
      }
      setMessages((m) => [
        ...m,
        { role: "user", content: `Generate a 5-question quiz on ${res.subject}` },
        { role: "assistant", content: `Here is a quick quiz on ${res.subject}. Pick an answer, then check how you did.` },
      ]);
      setQuiz(res);
      setRemaining(res.remaining);
    } catch (err) {
      toast.error("Could not create the quiz. Please try again.");
    } finally {
      setSending(false);
    }
  }

  const locked = !isPro && remaining === 0;

  return (
    <div className={`flex h-full flex-col overflow-hidden bg-card ${compact ? "" : "rounded-3xl border border-border shadow-soft"}`}>
      <div className="flex items-center gap-3 border-b border-border px-4 py-3.5">
        <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-primary to-[#C2410C] text-primary-foreground">
          <Sparkles className="h-[18px] w-[18px]" />
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-sm font-semibold leading-tight">AI Study Buddy</p>
          <p className="truncate text-[11px] text-muted-foreground">{subjectLine}</p>
        </div>
        <span className="rounded-full bg-success/10 px-2 py-1 text-[10px] font-semibold text-success">Online</span>
      </div>

      <div className="flex-1 space-y-3 overflow-y-auto px-4 py-4">
        {messages.length === 0 && (
          <div className="rounded-2xl bg-secondary px-3.5 py-2.5 text-[13px] leading-relaxed text-foreground">
            Hi {firstName(user)}! I&rsquo;m your Study Buddy. Ask me any doubt from your {subjectLine} syllabus — I&rsquo;ll explain it simply or solve it step by step.
          </div>
        )}
        {messages.map((m, i) => (
          <div key={i} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
            <p
              className={`max-w-[86%] whitespace-pre-wrap rounded-2xl px-3.5 py-2.5 text-[13px] leading-relaxed ${
                m.role === "user" ? "bg-primary text-primary-foreground" : "bg-secondary text-foreground"
              }`}
            >
              {m.content}
            </p>
          </div>
        ))}
        {sending && (
          <div className="flex justify-start">
            <span className="flex items-center gap-2 rounded-2xl bg-secondary px-3.5 py-2.5 text-[13px] text-muted-foreground">
              <Loader2 className="h-3.5 w-3.5 animate-spin" /> Thinking…
            </span>
          </div>
        )}
        {quiz && <QuizCard questions={quiz.questions} subject={quiz.subject} onDismiss={() => setQuiz(null)} />}
        <div ref={bottomRef} />
      </div>

      <div className="border-t border-border px-4 py-3">
        <div className="mb-2 flex flex-wrap gap-1.5">
          {chips.map((c) => (
            <button
              key={c.label}
              type="button"
              onClick={() => (c.quiz ? startQuiz() : c.value.endsWith(": ") ? setInput(c.value) : send(c.value))}
              disabled={sending || locked}
              className="rounded-full border border-border px-2.5 py-1 text-[11px] font-medium text-muted-foreground transition hover:border-primary hover:text-foreground disabled:opacity-50"
            >
              {c.label}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-2 rounded-xl border border-border bg-background px-3 py-2">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") send();
            }}
            placeholder={locked ? "Daily free limit reached" : "Ask a doubt…"}
            disabled={locked}
            className="min-w-0 flex-1 bg-transparent text-base outline-none placeholder:text-muted-foreground sm:text-sm"
          />
          <button
            onClick={() => send()}
            disabled={sending || locked || !input.trim()}
            aria-label="Send message"
            className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-primary text-primary-foreground disabled:opacity-40"
          >
            <Send className="h-4 w-4" />
          </button>
        </div>
        {isPro ? (
          <p className="mt-2 flex items-center gap-1 text-[11px] font-medium text-pro">
            <Sparkles className="h-3 w-3" /> Unlimited chats with Pro
          </p>
        ) : locked ? (
          <Link to="/upgrade" className="mt-2 flex items-center gap-1 text-[11px] font-semibold text-primary">
            <Lock className="h-3 w-3" /> Free messages used up · Upgrade for ₹300/mo <ArrowUpRight className="h-3 w-3" />
          </Link>
        ) : (
          <p className="mt-2 flex items-center gap-1 text-[11px] text-muted-foreground">
            <Lock className="h-3 w-3" /> {remaining ?? FREE_DAILY_LIMIT}/{FREE_DAILY_LIMIT} free messages left today
            <Link to="/upgrade" className="ml-1 font-semibold text-primary">Upgrade</Link>
          </p>
        )}
      </div>
    </div>
  );
}