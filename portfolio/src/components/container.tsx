import { ElementType, ReactNode } from "react";

type Props = {
  as?: ElementType;
  className?: string;
  children: ReactNode;
};

export function Container({ as: Component = "section", className = "", children }: Props) {
  const base =
    "mx-auto w-full max-w-6xl px-6 py-12 md:px-8 lg:px-12";
  const ComponentTag = Component as ElementType;
  return <ComponentTag className={`${base} ${className}`}>{children}</ComponentTag>;
}
