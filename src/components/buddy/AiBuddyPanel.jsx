import { Send, Sparkles, Lock } from "lucide-react";

const sampleMessages = [
  { role: "assistant", content: "Hi Rahul! I'm your Study Buddy. Ask me anything from your Class 10 CBSE syllabus — I'll explain it simply or solve it step by step." },
  { role: "user", content: "Explain balancing chemical equations simply" },
  { role: "assistant", content: "Think of a chemical equation like a recipe. The same atoms must go in and come out — only their arrangement changes. So we add coefficients in front of formulas until every element matches on both sides." },
];

const chips = ["Solve step-by-step", "Generate 5-min quiz", "Summarize chapter"];

export default function AiBuddyPanel({ compact = false }) {
  return (
    <div className={`flex h-full flex-col overflow-hidden bg-card ${compact ? "" : "rounded-3xl border border-border shadow-soft"}`}>
      <div className="flex items-center gap-3 border-b border-border px-4 py-3.5">
        <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-primary to-[#C2410C] text-primary-foreground">
          <Sparkles className="h-[18px] w-[18px]" />
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-sm font-semibold leading-tight">AI Study Buddy</p>
          <p className="truncate text-[11px] text-muted-foreground">Class 10 CBSE · Maths, Science</p>
        </div>
        <span className="rounded-full bg-success/10 px-2 py-1 text-[10px] font-semibold text-success">Online</span>
      </div>

      <div className="flex-1 space-y-3 overflow-y-auto px-4 py-4">
        {sampleMessages.map((m, i) => (
          <div key={i} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
            <p className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-[13px] leading-relaxed ${
              m.role === "user" ? "bg-primary text-primary-foreground" : "bg-secondary text-foreground"
            }`}>{m.content}</p>
          </div>
        ))}
        <div className="flex flex-wrap gap-1.5 pt-1">
          {chips.map((c) => (
            <span key={c} className="rounded-full border border-border px-2.5 py-1 text-[11px] font-medium text-muted-foreground">{c}</span>
          ))}
        </div>
      </div>

      <div className="border-t border-border px-4 py-3">
        <div className="flex items-center gap-2 rounded-xl border border-border bg-background px-3 py-2">
          <input placeholder="Ask a doubt…" className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground" />
          <button className="grid h-8 w-8 place-items-center rounded-lg bg-primary text-primary-foreground" aria-label="Send">
            <Send className="h-4 w-4" />
          </button>
        </div>
        <p className="mt-2 flex items-center gap-1 text-[11px] text-muted-foreground">
          <Lock className="h-3 w-3" /> 7/10 free messages left today
        </p>
      </div>
    </div>
  );
}import { Send, Sparkles, Lock } from "lucide-react";

const sampleMessages = [
  { role: "assistant", content: "Hi Rahul! I'm your Study Buddy. Ask me anything from your Class 10 CBSE syllabus — I'll explain it simply or solve it step by step." },
  { role: "user", content: "Explain balancing chemical equations simply" },
  { role: "assistant", content: "Think of a chemical equation like a recipe. The same atoms must go in and come out — only their arrangement changes. So we add coefficients in front of formulas until every element matches on both sides." },
];

const chips = ["Solve step-by-step", "Generate 5-min quiz", "Summarize chapter"];

export default function AiBuddyPanel({ compact = false }) {
  return (
    <div className={`flex h-full flex-col overflow-hidden bg-card ${compact ? "" : "rounded-3xl border border-border shadow-soft"}`}>
      <div className="flex items-center gap-3 border-b border-border px-4 py-3.5">
        <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-primary to-[#C2410C] text-primary-foreground">
          <Sparkles className="h-[18px] w-[18px]" />
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-sm font-semibold leading-tight">AI Study Buddy</p>
          <p className="truncate text-[11px] text-muted-foreground">Class 10 CBSE · Maths, Science</p>
        </div>
        <span className="rounded-full bg-success/10 px-2 py-1 text-[10px] font-semibold text-success">Online</span>
      </div>

      <div className="flex-1 space-y-3 overflow-y-auto px-4 py-4">
        {sampleMessages.map((m, i) => (
          <div key={i} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
            <p className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-[13px] leading-relaxed ${
              m.role === "user" ? "bg-primary text-primary-foreground" : "bg-secondary text-foreground"
            }`}>{m.content}</p>
          </div>
        ))}
        <div className="flex flex-wrap gap-1.5 pt-1">
          {chips.map((c) => (
            <span key={c} className="rounded-full border border-border px-2.5 py-1 text-[11px] font-medium text-muted-foreground">{c}</span>
          ))}
        </div>
      </div>

      <div className="border-t border-border px-4 py-3">
        <div className="flex items-center gap-2 rounded-xl border border-border bg-background px-3 py-2">
          <input placeholder="Ask a doubt…" className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground" />
          <button className="grid h-8 w-8 place-items-center rounded-lg bg-primary text-primary-foreground" aria-label="Send">
            <Send className="h-4 w-4" />
          </button>
        </div>
        <p className="mt-2 flex items-center gap-1 text-[11px] text-muted-foreground">
          <Lock className="h-3 w-3" /> 7/10 free messages left today
        </p>
      </div>
    </div>
  );
}import { Send, Sparkles, Lock } from "lucide-react";

const sampleMessages = [
  { role: "assistant", content: "Hi Rahul! I'm your Study Buddy. Ask me anything from your Class 10 CBSE syllabus — I'll explain it simply or solve it step by step." },
  { role: "user", content: "Explain balancing chemical equations simply" },
  { role: "assistant", content: "Think of a chemical equation like a recipe. The same atoms must go in and come out — only their arrangement changes. So we add coefficients in front of formulas until every element matches on both sides." },
];

const chips = ["Solve step-by-step", "Generate 5-min quiz", "Summarize chapter"];

export default function AiBuddyPanel({ compact = false }) {
  return (
    <div className={`flex h-full flex-col overflow-hidden bg-card ${compact ? "" : "rounded-3xl border border-border shadow-soft"}`}>
      <div className="flex items-center gap-3 border-b border-border px-4 py-3.5">
        <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-primary to-[#C2410C] text-primary-foreground">
          <Sparkles className="h-[18px] w-[18px]" />
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-sm font-semibold leading-tight">AI Study Buddy</p>
          <p className="truncate text-[11px] text-muted-foreground">Class 10 CBSE · Maths, Science</p>
        </div>
        <span className="rounded-full bg-success/10 px-2 py-1 text-[10px] font-semibold text-success">Online</span>
      </div>

      <div className="flex-1 space-y-3 overflow-y-auto px-4 py-4">
        {sampleMessages.map((m, i) => (
          <div key={i} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
            <p className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-[13px] leading-relaxed ${
              m.role === "user" ? "bg-primary text-primary-foreground" : "bg-secondary text-foreground"
            }`}>{m.content}</p>
          </div>
        ))}
        <div className="flex flex-wrap gap-1.5 pt-1">
          {chips.map((c) => (
            <span key={c} className="rounded-full border border-border px-2.5 py-1 text-[11px] font-medium text-muted-foreground">{c}</span>
          ))}
        </div>
      </div>

      <div className="border-t border-border px-4 py-3">
        <div className="flex items-center gap-2 rounded-xl border border-border bg-background px-3 py-2">
          <input placeholder="Ask a doubt…" className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground" />
          <button className="grid h-8 w-8 place-items-center rounded-lg bg-primary text-primary-foreground" aria-label="Send">
            <Send className="h-4 w-4" />
          </button>
        </div>
        <p className="mt-2 flex items-center gap-1 text-[11px] text-muted-foreground">
          <Lock className="h-3 w-3" /> 7/10 free messages left today
        </p>
      </div>
    </div>
  );
}import { Send, Sparkles, Lock } from "lucide-react";

const sampleMessages = [
  { role: "assistant", content: "Hi Rahul! I'm your Study Buddy. Ask me anything from your Class 10 CBSE syllabus — I'll explain it simply or solve it step by step." },
  { role: "user", content: "Explain balancing chemical equations simply" },
  { role: "assistant", content: "Think of a chemical equation like a recipe. The same atoms must go in and come out — only their arrangement changes. So we add coefficients in front of formulas until every element matches on both sides." },
];

const chips = ["Solve step-by-step", "Generate 5-min quiz", "Summarize chapter"];

export default function AiBuddyPanel({ compact = false }) {
  return (
    <div className={`flex h-full flex-col overflow-hidden bg-card ${compact ? "" : "rounded-3xl border border-border shadow-soft"}`}>
      <div className="flex items-center gap-3 border-b border-border px-4 py-3.5">
        <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-primary to-[#C2410C] text-primary-foreground">
          <Sparkles className="h-[18px] w-[18px]" />
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-sm font-semibold leading-tight">AI Study Buddy</p>
          <p className="truncate text-[11px] text-muted-foreground">Class 10 CBSE · Maths, Science</p>
        </div>
        <span className="rounded-full bg-success/10 px-2 py-1 text-[10px] font-semibold text-success">Online</span>
      </div>

      <div className="flex-1 space-y-3 overflow-y-auto px-4 py-4">
        {sampleMessages.map((m, i) => (
          <div key={i} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
            <p className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-[13px] leading-relaxed ${
              m.role === "user" ? "bg-primary text-primary-foreground" : "bg-secondary text-foreground"
            }`}>{m.content}</p>
          </div>
        ))}
        <div className="flex flex-wrap gap-1.5 pt-1">
          {chips.map((c) => (
            <span key={c} className="rounded-full border border-border px-2.5 py-1 text-[11px] font-medium text-muted-foreground">{c}</span>
          ))}
        </div>
      </div>

      <div className="border-t border-border px-4 py-3">
        <div className="flex items-center gap-2 rounded-xl border border-border bg-background px-3 py-2">
          <input placeholder="Ask a doubt…" className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground" />
          <button className="grid h-8 w-8 place-items-center rounded-lg bg-primary text-primary-foreground" aria-label="Send">
            <Send className="h-4 w-4" />
          </button>
        </div>
        <p className="mt-2 flex items-center gap-1 text-[11px] text-muted-foreground">
          <Lock className="h-3 w-3" /> 7/10 free messages left today
        </p>
      </div>
    </div>
  );
}import { Send, Sparkles, Lock } from "lucide-react";

const sampleMessages = [
  { role: "assistant", content: "Hi Rahul! I'm your Study Buddy. Ask me anything from your Class 10 CBSE syllabus — I'll explain it simply or solve it step by step." },
  { role: "user", content: "Explain balancing chemical equations simply" },
  { role: "assistant", content: "Think of a chemical equation like a recipe. The same atoms must go in and come out — only their arrangement changes. So we add coefficients in front of formulas until every element matches on both sides." },
];

const chips = ["Solve step-by-step", "Generate 5-min quiz", "Summarize chapter"];

export default function AiBuddyPanel({ compact = false }) {
  return (
    <div className={`flex h-full flex-col overflow-hidden bg-card ${compact ? "" : "rounded-3xl border border-border shadow-soft"}`}>
      <div className="flex items-center gap-3 border-b border-border px-4 py-3.5">
        <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-primary to-[#C2410C] text-primary-foreground">
          <Sparkles className="h-[18px] w-[18px]" />
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-sm font-semibold leading-tight">AI Study Buddy</p>
          <p className="truncate text-[11px] text-muted-foreground">Class 10 CBSE · Maths, Science</p>
        </div>
        <span className="rounded-full bg-success/10 px-2 py-1 text-[10px] font-semibold text-success">Online</span>
      </div>

      <div className="flex-1 space-y-3 overflow-y-auto px-4 py-4">
        {sampleMessages.map((m, i) => (
          <div key={i} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
            <p className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-[13px] leading-relaxed ${
              m.role === "user" ? "bg-primary text-primary-foreground" : "bg-secondary text-foreground"
            }`}>{m.content}</p>
          </div>
        ))}
        <div className="flex flex-wrap gap-1.5 pt-1">
          {chips.map((c) => (
            <span key={c} className="rounded-full border border-border px-2.5 py-1 text-[11px] font-medium text-muted-foreground">{c}</span>
          ))}
        </div>
      </div>

      <div className="border-t border-border px-4 py-3">
        <div className="flex items-center gap-2 rounded-xl border border-border bg-background px-3 py-2">
          <input placeholder="Ask a doubt…" className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground" />
          <button className="grid h-8 w-8 place-items-center rounded-lg bg-primary text-primary-foreground" aria-label="Send">
            <Send className="h-4 w-4" />
          </button>
        </div>
        <p className="mt-2 flex items-center gap-1 text-[11px] text-muted-foreground">
          <Lock className="h-3 w-3" /> 7/10 free messages left today
        </p>
      </div>
    </div>
  );
}import { Send, Sparkles, Lock } from "lucide-react";

const sampleMessages = [
  { role: "assistant", content: "Hi Rahul! I'm your Study Buddy. Ask me anything from your Class 10 CBSE syllabus — I'll explain it simply or solve it step by step." },
  { role: "user", content: "Explain balancing chemical equations simply" },
  { role: "assistant", content: "Think of a chemical equation like a recipe. The same atoms must go in and come out — only their arrangement changes. So we add coefficients in front of formulas until every element matches on both sides." },
];

const chips = ["Solve step-by-step", "Generate 5-min quiz", "Summarize chapter"];

export default function AiBuddyPanel({ compact = false }) {
  return (
    <div className={`flex h-full flex-col overflow-hidden bg-card ${compact ? "" : "rounded-3xl border border-border shadow-soft"}`}>
      <div className="flex items-center gap-3 border-b border-border px-4 py-3.5">
        <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-primary to-[#C2410C] text-primary-foreground">
          <Sparkles className="h-[18px] w-[18px]" />
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-sm font-semibold leading-tight">AI Study Buddy</p>
          <p className="truncate text-[11px] text-muted-foreground">Class 10 CBSE · Maths, Science</p>
        </div>
        <span className="rounded-full bg-success/10 px-2 py-1 text-[10px] font-semibold text-success">Online</span>
      </div>

      <div className="flex-1 space-y-3 overflow-y-auto px-4 py-4">
        {sampleMessages.map((m, i) => (
          <div key={i} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
            <p className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-[13px] leading-relaxed ${
              m.role === "user" ? "bg-primary text-primary-foreground" : "bg-secondary text-foreground"
            }`}>{m.content}</p>
          </div>
        ))}
        <div className="flex flex-wrap gap-1.5 pt-1">
          {chips.map((c) => (
            <span key={c} className="rounded-full border border-border px-2.5 py-1 text-[11px] font-medium text-muted-foreground">{c}</span>
          ))}
        </div>
      </div>

      <div className="border-t border-border px-4 py-3">
        <div className="flex items-center gap-2 rounded-xl border border-border bg-background px-3 py-2">
          <input placeholder="Ask a doubt…" className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground" />
          <button className="grid h-8 w-8 place-items-center rounded-lg bg-primary text-primary-foreground" aria-label="Send">
            <Send className="h-4 w-4" />
          </button>
        </div>
        <p className="mt-2 flex items-center gap-1 text-[11px] text-muted-foreground">
          <Lock className="h-3 w-3" /> 7/10 free messages left today
        </p>
      </div>
    </div>
  );
}import { Send, Sparkles, Lock } from "lucide-react";

const sampleMessages = [
  { role: "assistant", content: "Hi Rahul! I'm your Study Buddy. Ask me anything from your Class 10 CBSE syllabus — I'll explain it simply or solve it step by step." },
  { role: "user", content: "Explain balancing chemical equations simply" },
  { role: "assistant", content: "Think of a chemical equation like a recipe. The same atoms must go in and come out — only their arrangement changes. So we add coefficients in front of formulas until every element matches on both sides." },
];

const chips = ["Solve step-by-step", "Generate 5-min quiz", "Summarize chapter"];

export default function AiBuddyPanel({ compact = false }) {
  return (
    <div className={`flex h-full flex-col overflow-hidden bg-card ${compact ? "" : "rounded-3xl border border-border shadow-soft"}`}>
      <div className="flex items-center gap-3 border-b border-border px-4 py-3.5">
        <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-primary to-[#C2410C] text-primary-foreground">
          <Sparkles className="h-[18px] w-[18px]" />
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-sm font-semibold leading-tight">AI Study Buddy</p>
          <p className="truncate text-[11px] text-muted-foreground">Class 10 CBSE · Maths, Science</p>
        </div>
        <span className="rounded-full bg-success/10 px-2 py-1 text-[10px] font-semibold text-success">Online</span>
      </div>

      <div className="flex-1 space-y-3 overflow-y-auto px-4 py-4">
        {sampleMessages.map((m, i) => (
          <div key={i} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
            <p className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-[13px] leading-relaxed ${
              m.role === "user" ? "bg-primary text-primary-foreground" : "bg-secondary text-foreground"
            }`}>{m.content}</p>
          </div>
        ))}
        <div className="flex flex-wrap gap-1.5 pt-1">
          {chips.map((c) => (
            <span key={c} className="rounded-full border border-border px-2.5 py-1 text-[11px] font-medium text-muted-foreground">{c}</span>
          ))}
        </div>
      </div>

      <div className="border-t border-border px-4 py-3">
        <div className="flex items-center gap-2 rounded-xl border border-border bg-background px-3 py-2">
          <input placeholder="Ask a doubt…" className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground" />
          <button className="grid h-8 w-8 place-items-center rounded-lg bg-primary text-primary-foreground" aria-label="Send">
            <Send className="h-4 w-4" />
          </button>
        </div>
        <p className="mt-2 flex items-center gap-1 text-[11px] text-muted-foreground">
          <Lock className="h-3 w-3" /> 7/10 free messages left today
        </p>
      </div>
    </div>
  );
}import { Send, Sparkles, Lock } from "lucide-react";

const sampleMessages = [
  { role: "assistant", content: "Hi Rahul! I'm your Study Buddy. Ask me anything from your Class 10 CBSE syllabus — I'll explain it simply or solve it step by step." },
  { role: "user", content: "Explain balancing chemical equations simply" },
  { role: "assistant", content: "Think of a chemical equation like a recipe. The same atoms must go in and come out — only their arrangement changes. So we add coefficients in front of formulas until every element matches on both sides." },
];

const chips = ["Solve step-by-step", "Generate 5-min quiz", "Summarize chapter"];

export default function AiBuddyPanel({ compact = false }) {
  return (
    <div className={`flex h-full flex-col overflow-hidden bg-card ${compact ? "" : "rounded-3xl border border-border shadow-soft"}`}>
      <div className="flex items-center gap-3 border-b border-border px-4 py-3.5">
        <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-primary to-[#C2410C] text-primary-foreground">
          <Sparkles className="h-[18px] w-[18px]" />
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-sm font-semibold leading-tight">AI Study Buddy</p>
          <p className="truncate text-[11px] text-muted-foreground">Class 10 CBSE · Maths, Science</p>
        </div>
        <span className="rounded-full bg-success/10 px-2 py-1 text-[10px] font-semibold text-success">Online</span>
      </div>

      <div className="flex-1 space-y-3 overflow-y-auto px-4 py-4">
        {sampleMessages.map((m, i) => (
          <div key={i} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
            <p className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-[13px] leading-relaxed ${
              m.role === "user" ? "bg-primary text-primary-foreground" : "bg-secondary text-foreground"
            }`}>{m.content}</p>
          </div>
        ))}
        <div className="flex flex-wrap gap-1.5 pt-1">
          {chips.map((c) => (
            <span key={c} className="rounded-full border border-border px-2.5 py-1 text-[11px] font-medium text-muted-foreground">{c}</span>
          ))}
        </div>
      </div>

      <div className="border-t border-border px-4 py-3">
        <div className="flex items-center gap-2 rounded-xl border border-border bg-background px-3 py-2">
          <input placeholder="Ask a doubt…" className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground" />
          <button className="grid h-8 w-8 place-items-center rounded-lg bg-primary text-primary-foreground" aria-label="Send">
            <Send className="h-4 w-4" />
          </button>
        </div>
        <p className="mt-2 flex items-center gap-1 text-[11px] text-muted-foreground">
          <Lock className="h-3 w-3" /> 7/10 free messages left today
        </p>
      </div>
    </div>
  );
}