type TagChipProps = {
  label: string;
};

export default function TagChip({ label }: TagChipProps) {
  return (
    <div className="px-3 py-1 rounded-lg bg-neutral-900 border border-neutral-800 text-neutral-300 text-xs font-medium">
      #{label}
    </div>
  );
}