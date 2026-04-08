import type { CSSProperties, ReactNode } from "react";

export type CardSize = "small" | "medium" | "large";

export type CardProps = {
  children: ReactNode;
  size?: CardSize;
  className?: string;
  style?: CSSProperties;
};
