import { useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { Loader2, Check, ShieldCheck, Smartphone, CreditCard, Sparkles } from "lucide-react";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Drawer, DrawerContent } from "@/components/ui/drawer";
import { useIsMobile } from "@/hooks/use-mobile";
import { upgradeToPro } from "@/lib/server-fns";

const money = (n) => `₹${n}`;

export default function CheckoutDialog({ open, onOpenChange, onSuccess }) {
  const isMobile = useIsMobile();
  const upgrade = useServerFn(upgradeToPro);
  const [method, setMethod] = useState("upi");
  const [upi, setUpi] = useState("");
  const [card, setCard] = useState({ number: "", name: "", expiry: "", cvv: "" });
  const [stage, setStage] = useState("form");
  const [reference, setReference] = useState("");
  const [error, setError] = useState("");

  const upiValid = /^[\w.\-]{2,}@[a-zA-Z]{2,}$/.test(upi.trim());
  const cardDigits = card.number.replace(/\s/g, "");
  const cardValid = cardDigits.length >= 12 && card.expiry.trim().length >= 4 && card.cvv.trim().length >= 3 && card.name.trim().length > 2;
  const canPay = method === "upi" ? upiValid : cardValid;

  const close = (next) => {
    onOpenChange(next);
    if (!next) setTimeout(() => { setStage("form"); setError(""); }, 250);
  };

  async function pay() {
    if (!canPay || stage === "processing") return;
    setError("");
    setStage("processing");
    try {
      await new Promise((r) => setTimeout(r, 1400));
      const res = await upgrade({ data: { method } });
      setReference(res.subscription?.reference || "");
      setStage("done");
      onSuccess?.();
    } catch (err) {
      setError("The payment could not be completed. Please try again.");
      setStage("form");
    }
  }

  const body = (
    <div className="flex h-full flex-col">
      <div className="border-b border-border px-5 py-4">
        <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">StudyHard Pro</p>
        <div className="mt-1 flex items-end gap-1.5">
          <p className="font-display text-2xl font-semibold">{money(300)}</p>
          <p className="pb-0.5 text-sm text-muted-foreground">/ month</p>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-5 py-4">
        {stage === "done" ? (
          <div className="py-6 text-center">
            <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-success/10 text-success">
              <Check className="h-7 w-7" strokeWidth={3} />
            </span>
            <p className="mt-4 font-display text-xl font-semibold">You&rsquo;re on Pro</p>
            <p className="mt-1 text-sm text-muted-foreground">Unlimited AI tutor, mock tests and analytics are unlocked.</p>
            <p className="mt-4 inline-block rounded-lg bg-secondary px-3 py-1.5 text-xs font-semibold">Ref {reference}</p>
          </div>
        ) : stage === "processing" ? (
          <div className="flex flex-col items-center py-12 text-center">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
            <p className="mt-3 text-sm font-semibold">Confirming your payment…</p>
            <p className="mt-1 text-xs text-muted-foreground">This is a simulated checkout, no money is charged.</p>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setMethod("upi")}
                className={`flex min-h-14 flex-col items-start justify-center rounded-xl border px-3 text-left ${method === "upi" ? "border-primary bg-accent" : "border-border"}`}
              >
                <Smartphone className="h-4 w-4 text-primary" />
                <span className="mt-1 text-sm font-semibold">UPI</span>
              </button>
              <button
                type="button"
                onClick={() => setMethod("card")}
                className={`flex min-h-14 flex-col items-start justify-center rounded-xl border px-3 text-left ${method === "card" ? "border-primary bg-accent" : "border-border"}`}
              >
                <CreditCard className="h-4 w-4 text-primary" />
                <span className="mt-1 text-sm font-semibold">Card</span>
              </button>
            </div>

            {method === "upi" ? (
              <div className="mt-4">
                <label className="text-xs font-semibold" htmlFor="upi">UPI ID</label>
                <input
                  id="upi"
                  value={upi}
                  onChange={(e) => setUpi(e.target.value)}
                  placeholder="yourname@upi"
                  className="mt-1 min-h-11 w-full rounded-xl border border-border px-3 text-base outline-none focus:border-primary sm:text-sm"
                />
                <p className="mt-1.5 text-[11px] text-muted-foreground">Any UPI app works — GPay, PhonePe, Paytm.</p>
              </div>
            ) : (
              <div className="mt-4 space-y-3">
                <div>
                  <label className="text-xs font-semibold" htmlFor="cardno">Card number</label>
                  <input
                    id="cardno"
                    inputMode="numeric"
                    value={card.number}
                    onChange={(e) => setCard({ ...card, number: e.target.value.replace(/[^\d ]/g, "").slice(0, 19) })}
                    placeholder="4111 1111 1111 1111"
                    className="mt-1 min-h-11 w-full rounded-xl border border-border px-3 text-base outline-none focus:border-primary sm:text-sm"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold" htmlFor="cardname">Name on card</label>
                  <input
                    id="cardname"
                    value={card.name}
                    onChange={(e) => setCard({ ...card, name: e.target.value })}
                    placeholder="Full name"
                    className="mt-1 min-h-11 w-full rounded-xl border border-border px-3 text-base outline-none focus:border-primary sm:text-sm"
                  />
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="text-xs font-semibold" htmlFor="exp">Expiry</label>
                    <input
                      id="exp"
                      value={card.expiry}
                      onChange={(e) => setCard({ ...card, expiry: e.target.value.slice(0, 5) })}
                      placeholder="MM/YY"
                      className="mt-1 min-h-11 w-full rounded-xl border border-border px-3 text-base outline-none focus:border-primary sm:text-sm"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold" htmlFor="cvv">CVV</label>
                    <input
                      id="cvv"
                      inputMode="numeric"
                      value={card.cvv}
                      onChange={(e) => setCard({ ...card, cvv: e.target.value.replace(/\D/g, "").slice(0, 4) })}
                      placeholder="123"
                      className="mt-1 min-h-11 w-full rounded-xl border border-border px-3 text-base outline-none focus:border-primary sm:text-sm"
                    />
                  </div>
                </div>
              </div>
            )}

            {error && <p className="mt-3 rounded-lg bg-destructive/10 px-3 py-2 text-xs text-destructive">{error}</p>}

            <p className="mt-4 flex items-start gap-1.5 text-[11px] leading-relaxed text-muted-foreground">
              <ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0" /> Simulated checkout for this demo — no real money is charged. Renews at {money(300)}/month.
            </p>
          </>
        )}
      </div>

      {stage !== "done" && (
        <div className="border-t border-border px-5 py-4">
          <button
            onClick={pay}
            disabled={!canPay || stage === "processing"}
            className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-primary text-sm font-semibold text-primary-foreground shadow-soft disabled:opacity-50"
          >
            {stage === "processing" ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />}
            {stage === "processing" ? "Processing…" : `Pay ${money(300)} and go Pro`}
          </button>
        </div>
      )}
      {stage === "done" && (
        <div className="border-t border-border px-5 py-4">
          <button onClick={() => close(false)} className="min-h-12 w-full rounded-xl bg-foreground text-sm font-semibold text-background">
            Start studying
          </button>
        </div>
      )}
    </div>
  );

  if (isMobile) {
    return (
      <Drawer open={open} onOpenChange={close}>
        <DrawerContent className="h-[88vh] p-0">
          {body}
        </DrawerContent>
      </Drawer>
    );
  }

  return (
    <Dialog open={open} onOpenChange={close}>
      <DialogContent className="max-w-md p-0">{body}</DialogContent>
    </Dialog>
  );
}