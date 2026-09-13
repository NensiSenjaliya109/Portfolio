import { useEffect } from "react";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8000";

/**
 * Notifies the backend once per browser session that someone opened the site.
 * Only non-sensitive, standard request metadata is sent (page, referrer, browser
 * language, viewport, client timestamp). The backend decides — via its own env
 * config — whether to email a notification and whether to attempt IP geolocation.
 * See backend/.env.example for the toggles (VISIT_NOTIFICATIONS_ENABLED, GEO_LOOKUP_ENABLED).
 *
 * This fails silently: a blocked network call or ad-blocker should never affect
 * the visitor's experience of the site.
 */
export function useVisitTracker() {
  useEffect(() => {
    const alreadyLogged = sessionStorage.getItem("visit_logged");
    if (alreadyLogged) return;

    const payload = {
      page: window.location.pathname,
      referrer: document.referrer || "direct",
      user_agent: navigator.userAgent,
      language: navigator.language,
      viewport: `${window.innerWidth}x${window.innerHeight}`,
      client_timestamp: new Date().toISOString(),
    };

    fetch(`${API_URL}/api/visit`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      keepalive: true,
    })
      .then(() => {
        sessionStorage.setItem("visit_logged", "true");
      })
      .catch(() => {
        // Silently ignore — visitor analytics should never surface errors to the user.
      });
  }, []);
}
