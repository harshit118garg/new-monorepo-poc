import React from "react";
import "./input.css";
import type { InputFieldProps } from "./types";

const InputField = ({ label, value, onChange, validation, fieldError, helperText, placeholder, id }: InputFieldProps) => {
  const hasError = !!fieldError || (validation?.required && !value.trim()); // ✅ !!fieldError + trim()
  const hasValue = value.trim().length > 0;

  // ✅ Better focus detection (use ref instead of document.activeElement)
  const [isFocused, setIsFocused] = React.useState(false);

  return (
    <div className="input-container">
      {label && (
        <label htmlFor={id} className={`input-label ${hasValue || isFocused ? "label-float" : ""}`}>
          {label}
        </label>
      )}
      <input
        id={id}
        type={validation?.type ?? "text"}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        className={`input-field ${hasError ? "input-error" : ""}`}
      />
      {fieldError && (
        <div className="input-error-text" id={`${id}-error`}>
          {fieldError}
        </div>
      )}
      {helperText && !fieldError && <div className="input-helper-text">{helperText}</div>}
    </div>
  );
};

export default React.memo(InputField);
