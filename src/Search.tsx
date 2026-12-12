type Props = { value: string; onChange: (value: string) => void; placeholder: string };

export default function Search({ value, onChange, placeholder }: Props) {
  return (
    <input
      type="search"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      aria-label={placeholder}
      className="w-full rounded-full border border-gray-400 bg-transparent px-4 py-2 text-sm outline-accent sm:w-72"
    />
  );
}
