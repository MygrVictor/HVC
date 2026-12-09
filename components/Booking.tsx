"use client";

import Cal, { getCalApi } from "@calcom/embed-react";
import { useEffect } from "react";
import { track } from "@/components/analytics";

const namespace = "rdv";

/** Agenda Cal.com intégré dans la page : le visiteur choisit un créneau sans quitter le site. */
export default function Booking({ calLink }: { calLink: string }) {
  useEffect(() => {
    (async () => {
      const cal = await getCalApi({ namespace });
      cal("ui", {
        theme: "light",
        cssVarsPerTheme: { light: { "cal-brand": "#0f6088" }, dark: { "cal-brand": "#0f6088" } },
        hideEventTypeDetails: false,
        layout: "month_view",
      });
      // Conversion : rendez-vous réservé. Le nom est celui que Google Ads attend
      // (action « Book appointment », importée d'Analytics) : ne pas le changer.
      cal("on", {
        action: "bookingSuccessful",
        callback: () => track("ads_conversion_Book_appointment_1", { method: "cal.com" }),
      });
    })();
  }, []);

  return (
    <Cal
      namespace={namespace}
      calLink={calLink}
      config={{ layout: "month_view", theme: "light" }}
      className="min-h-[640px] w-full overflow-auto"
    />
  );
}
