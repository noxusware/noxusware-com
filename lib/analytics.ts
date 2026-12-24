/**
 * Google Analytics, loaded only after a visitor accepts it. While the id is empty there is no question,
 * no footer link and no privacy paragraph about it.
 */
export const GA_ID: string = process.env.NEXT_PUBLIC_GA_ID ?? "";

const KEY = "noxusware_analytics";
const CHANGED = "noxusware-analytics-change";

export type Choice = "yes" | "no" | "ask";

declare global {
  interface Window {
    dataLayer?: unknown[];
  }
}

/** The answer for this page only, for browsers that block storage. */
let unsaved: Choice = "ask";

export function readChoice(): Choice {
  try {
    const saved = localStorage.getItem(KEY);
    return saved === "yes" || saved === "no" ? saved : unsaved;
  } catch {
    return unsaved;
  }
}

/** Also hears an answer given in another tab ("storage"), or while this page was kept for the Back button ("pageshow"). */
export function onChoice(callback: () => void) {
  const events = [CHANGED, "storage", "pageshow"];
  events.forEach((name) => window.addEventListener(name, callback));
  return () => events.forEach((name) => window.removeEventListener(name, callback));
}

/** "ask" shows the question again. */
export function saveChoice(choice: Choice) {
  try {
    if (choice === "ask") localStorage.removeItem(KEY);
    else localStorage.setItem(KEY, choice);
    unsaved = "ask";
  } catch {
    // Storage is blocked, so the question comes back on the next page.
    unsaved = choice;
  }
  window.dispatchEvent(new Event(CHANGED));
}

let loaded = false;

// Google's script only understands the `arguments` object, not an array.
// eslint-disable-next-line @typescript-eslint/no-unused-vars
function gtag(..._args: unknown[]) {
  // eslint-disable-next-line prefer-rest-params
  (window.dataLayer ??= []).push(arguments);
}

export function startAnalytics() {
  Reflect.set(window, `ga-disable-${GA_ID}`, false);
  if (loaded) return;
  loaded = true;
  gtag("consent", "default", {
    analytics_storage: "granted",
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
  });
  gtag("js", new Date());
  gtag("config", GA_ID, { allow_google_signals: false });
  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
  document.head.append(script);
}

/** Stops counting and removes the cookies already set. */
export function stopAnalytics() {
  Reflect.set(window, `ga-disable-${GA_ID}`, true);
  const site = location.hostname.replace(/^www\./, "");
  for (const cookie of document.cookie.split("; ")) {
    const name = cookie.split("=")[0];
    if (!/^_ga/.test(name)) continue;
    for (const domain of ["", `; domain=${site}`, `; domain=.${site}`]) {
      document.cookie = `${name}=; max-age=0; path=/${domain}`;
    }
  }
}

/** Counts that something happened. Never pass names, addresses or messages. */
export function track(event: "whatsapp_click" | "form_sent" | "leedza_open") {
  if (GA_ID && readChoice() === "yes") gtag("event", event);
}
