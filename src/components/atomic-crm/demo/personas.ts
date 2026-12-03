export type Persona = {
  id: string;
  name: string;
  role: string;
  /** How long ago the persona joined, in days. */
  joinedDaysAgo: number;
  isNewUser: boolean;
};

export const PERSONAS: Persona[] = [
  {
    id: "rep-new",
    name: "New sales rep",
    role: "Sales rep",
    joinedDaysAgo: 3,
    isNewUser: true,
  },
  {
    id: "rep-exp",
    name: "Experienced sales rep",
    role: "Sales rep",
    joinedDaysAgo: 365 * 2,
    isNewUser: false,
  },
  {
    id: "mgr-01",
    name: "Sales manager",
    role: "Sales manager",
    joinedDaysAgo: 365 * 4,
    isNewUser: false,
  },
];

export const PERSONA_STORAGE_KEY = "demo-persona";
const DAY_MS = 24 * 60 * 60 * 1000;

export const getCurrentPersona = (): Persona => {
  const id = localStorage.getItem(PERSONA_STORAGE_KEY);
  return PERSONAS.find((persona) => persona.id === id) ?? PERSONAS[0];
};

export const setCurrentPersona = (id: string) => {
  localStorage.setItem(PERSONA_STORAGE_KEY, id);
};

export const getSignedUpAt = (persona: Persona) =>
  new Date(Date.now() - persona.joinedDaysAgo * DAY_MS).toISOString();
