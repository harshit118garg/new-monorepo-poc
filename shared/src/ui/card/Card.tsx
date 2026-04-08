import type { CSSProperties } from "react";
import "./Card.css";
import type { CardProps } from "./types";
import React, { type ReactNode } from "react";

export const CARD_PADDING_MAP = {
  small: "12px",
  medium: "20px",
  large: "32px",
};

export const Card = ({ children, size = "medium", className = "", style }: CardProps) => {
  const customStyles = {
    "--card-padding": CARD_PADDING_MAP[size],
    ...style,
  } as CSSProperties;

  return (
    <div className={`card ${className}`} style={customStyles}>
      {children}
    </div>
  );
};

export const CardTitle = ({ children }: { children: React.ReactNode }) => <h3 className="card-title">{children}</h3>;

export const CardHeader = ({ children }: { children: ReactNode }) => {
  // We separate actions from title/description automatically if they exist
  const childrenArray = React.Children.toArray(children);
  const action = childrenArray.find((child) => (child as any).type?.name === "CardAction");
  const otherContent = childrenArray.filter((child) => (child as any).type?.name !== "CardAction");

  return (
    <div className="card-header">
      <div className="card-header-text-group">{otherContent}</div>
      {action && <div className="card-action">{action}</div>}
    </div>
  );
};

export const CardDescription = ({ children }: { children: React.ReactNode }) => <p className="card-description">{children}</p>;

export const CardAction = ({ children }: { children: React.ReactNode }) => <div className="card-action-inner">{children}</div>;

export const CardContent = ({ children }: { children: React.ReactNode }) => <div className="card-content">{children}</div>;

export const CardFooter = ({ children }: { children: React.ReactNode }) => <div className="card-footer">{children}</div>;
