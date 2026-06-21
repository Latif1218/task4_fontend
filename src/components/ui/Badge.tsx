import { ReactNode } from "react";
import clsx from "clsx";

export default function Badge({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <span
      className={clsx(
        "inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium capitalize",
        className
      )}
    >
      {children}
    </span>
  );
}
