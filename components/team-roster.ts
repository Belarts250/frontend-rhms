export type RosterMember = { id: string; name: string | null; classLevel: string | null; registeredAt?: string | null };

export function memberClassLabel(classLevel: string | null | undefined) {
  return classLevel || "Class needs confirmation";
}
