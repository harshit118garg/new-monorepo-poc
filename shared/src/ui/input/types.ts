import type { DefaultRulesTypes } from "../../types";

export interface InputFieldProps {
  label: string;
  value: string;
  validation: DefaultRulesTypes;
  fieldError: string;
  helperText: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  id: string;
  placeholder?: string;
}
