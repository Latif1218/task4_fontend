import clsx from "clsx";
import { Category } from "@/types";

export default function CategoryFilter({
  categories,
  selected,
  onSelect,
}: {
  categories: Category[];
  selected: string | null;
  onSelect: (id: string | null) => void;
}) {
  return (
    <div className="flex flex-wrap gap-2">
      <button
        onClick={() => onSelect(null)}
        className={clsx(
          "rounded-full px-4 py-1.5 text-sm font-medium transition-colors",
          !selected ? "bg-ink text-canvas" : "bg-white text-charcoal border border-line"
        )}
      >
        সব
      </button>
      {categories.map((cat) => (
        <button
          key={cat.id}
          onClick={() => onSelect(cat.id)}
          className={clsx(
            "rounded-full px-4 py-1.5 text-sm font-medium transition-colors",
            selected === cat.id
              ? "bg-ink text-canvas"
              : "bg-white text-charcoal border border-line"
          )}
        >
          {cat.name}
        </button>
      ))}
    </div>
  );
}
