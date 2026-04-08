export interface DefaultRulesTypes {
  required: boolean;
  type: "text" | "email" | "number" | "password";
  label: string;
  minLength?: number;
}

export type MenuTextColorTypes = "primary" | "secondary" | "error" | "warning" | "info" | "success" | "inherit";

export interface DTO {
  fieldsName: Record<string, string | DTO>;
  defaultRules: Record<string, DefaultRulesTypes>;
  submitJson: Record<string, any>;
  displayJson: Record<string, any>;
  fieldError: Record<string, string>;
  helperText: Record<string, string>;
  dtoName: string;
  menuTextColor: MenuTextColorTypes;
}
