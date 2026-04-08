import React from "react";

export type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  label: string;
  icon?: React.ReactNode;
  iconPosition?: "left" | "right";
  variant?: "primary" | "secondary" | "blur";
  fullWidth?: boolean;
  onClick: (e: React.MouseEvent<HTMLButtonElement>) => void;  // Optional, inherits from attrs
  onHoverStart?: (e: React.MouseEvent<HTMLButtonElement>) => void;
  onHoverEnd?: (e: React.MouseEvent<HTMLButtonElement>) => void;
};