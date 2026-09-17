import { getSupabase } from "@/utils/supabase";

type LeadSource = "service_card" | "floating_button" | "contact_form";

type LeadEventInput = {
  source: LeadSource;
  serviceId?: string;
  serviceTitle?: string;
  serviceType?: string;
  name?: string;
  phone?: string;
};

// Fire-and-forget: never blocks or throws, so a missing/misconfigured
// Supabase project never prevents the actual WhatsApp action.
export function logLead(event: LeadEventInput): void {
  getSupabase().then((supabase) => {
    if (!supabase) return;

    supabase
      .from("lead_events")
      .insert({
        source: event.source,
        service_id: event.serviceId ?? null,
        service_title: event.serviceTitle ?? null,
        service_type: event.serviceType ?? null,
        name: event.name ?? null,
        phone: event.phone ?? null,
      })
      .then(({ error }) => {
        if (error) {
          console.error("Lead log failed:", error.message);
        }
      });
  });
}
