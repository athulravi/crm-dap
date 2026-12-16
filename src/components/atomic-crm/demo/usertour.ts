import { getSignedUpAt, type Persona } from "./personas";

type UsertourApi = {
  init: (token: string) => void;
  identify: (id: string, attributes?: Record<string, unknown>) => unknown;
  reset: () => unknown;
};

const getUsertour = (): UsertourApi | undefined =>
  (window as unknown as { usertour?: UsertourApi }).usertour;

export const USERTOUR_SUFFIX_STORAGE_KEY = "demo-usertour-suffix";

/** Per-browser random suffix, so each browser is its own Usertour user. */
const getUserSuffix = (): string => {
  const existing = localStorage.getItem(USERTOUR_SUFFIX_STORAGE_KEY);
  if (existing) return existing;
  const suffix = Math.random().toString(36).slice(2, 10);
  localStorage.setItem(USERTOUR_SUFFIX_STORAGE_KEY, suffix);
  return suffix;
};

const identify = (usertour: UsertourApi, persona: Persona) =>
  usertour.identify(`${persona.id}-${getUserSuffix()}`, {
    name: persona.name,
    role: persona.role,
    signed_up_at: getSignedUpAt(persona),
    is_new_user: persona.isNewUser,
  });

/** Starts Usertour and identifies the current persona. Call once per page load. */
export const initUsertour = (persona: Persona) => {
  const token = import.meta.env.VITE_USERTOUR_TOKEN as string | undefined;
  const usertour = getUsertour();
  if (!usertour || !token) {
    console.warn(
      "Usertour is not started: paste the loader snippet in index.html and set VITE_USERTOUR_TOKEN in .env.demo.",
    );
    return;
  }
  usertour.init(token);
  identify(usertour, persona);
};

/**
 * Switches the identified user. The docs describe reset() for sign-out and
 * identify() for sign-in but no explicit "switch user" sequence, so this does
 * reset() then identify().
 */
export const switchUsertourPersona = (persona: Persona) => {
  const usertour = getUsertour();
  if (!usertour) return;
  usertour.reset();
  identify(usertour, persona);
};

/** Forgets this browser's Usertour user and reloads, to replay the tours from scratch. */
export const resetDemo = () => {
  getUsertour()?.reset();
  localStorage.removeItem(USERTOUR_SUFFIX_STORAGE_KEY);
  window.location.reload();
};
