export const CLASS_GROUPS = [
  "Y1A", "Y1B", "Y1C", "Y2A", "Y2B", "Y2C", "Y3A", "Y3B", "Y3C", "GEN AI",
] as const;

const groups: readonly string[] = CLASS_GROUPS;

export function isClassGroup(value: string) {
  return groups.includes(value);
}

export function ClassGroupSelect({ value, onChange, id }: {
  value: string;
  onChange: (value: string) => void;
  id: string;
}) {
  const legacy = value && value !== "Not added" && !isClassGroup(value);
  return (
    <select className="select" id={id} value={legacy || isClassGroup(value) ? value : ""} onChange={event => onChange(event.target.value)}>
      <option value="">Select a class</option>
      {legacy && <option value={value} disabled>{value} (previous value)</option>}
      {CLASS_GROUPS.map(group => <option key={group} value={group}>{group}</option>)}
    </select>
  );
}
