import type { CSSProperties, ReactNode } from "react";

type BubbleProps = {
  color: string;
  children?: ReactNode;
  className?: string;
  style?: CSSProperties;
};

export function Bubble({ color, children, className = "", style }: BubbleProps) {
  return (
    <div
      className={`bubble ${className}`}
      style={{ "--bubble-color": color, ...style } as CSSProperties}
    >
      {children}
    </div>
  );
}
