export const ROLES = [
  { value: "patient", label: "I live with ALS or a similar condition" },
  { value: "caregiver", label: "I care for someone who does" },
  { value: "clinician", label: "I am a clinician or care organisation" },
  { value: "researcher", label: "I am a researcher" },
  { value: "investor", label: "I am an investor" },
  { value: "other", label: "Something else" },
] as const;

export type Role = (typeof ROLES)[number]["value"];
export const ROLE_VALUES = ROLES.map((r) => r.value) as readonly string[];
