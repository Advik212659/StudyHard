import { useCallback, useEffect, useState } from "react";
import { base44 } from "@/api/base44Client";

export default function usePlan() {
  const [subscription, setSubscription] = useState(null);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    try {
      const subs = await base44.entities.Subscription.filter({ status: "active" });
      const list = Array.isArray(subs) ? subs : subs?.items || [];
      setSubscription(list[0] || null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  return { isPro: !!subscription, subscription, loading, refreshPlan: load };
}