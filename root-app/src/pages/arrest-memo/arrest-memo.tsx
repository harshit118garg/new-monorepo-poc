import InputField from "shared/src/ui/input";
import useArrestMemoController from "./arrest-memo-controller";

export default function ArrestMemo() {
  const { dto } = useArrestMemoController();

  const { defaultRules, fieldError, fieldsName, helperText, submitJson } = dto;

  const { firstName, lastName, phone } = fieldsName as Record<string, string>;

  return (
    <div>
      <h2>Arrest Memo</h2>
      <InputField
        label={defaultRules.firstName.label}
        value={submitJson[firstName] || ""}
        validation={defaultRules[firstName]}
        fieldError={fieldError[firstName] || ""}
        helperText={helperText[firstName] || ""}
        onChange={(e) => console.log(e.target.value)}
        id={firstName}
      />
      <InputField
        label={defaultRules.lastName.label}
        value={submitJson[lastName] || ""}
        validation={defaultRules[lastName]}
        fieldError={fieldError[lastName] || ""}
        helperText={helperText[lastName] || ""}
        onChange={(e) => console.log(e.target.value)}
        id={lastName}
      />
      <InputField
        label={defaultRules[phone]?.label || "Phone"}
        value={submitJson[phone] || ""}
        validation={defaultRules[phone]}
        fieldError={fieldError[phone] || ""}
        helperText={helperText[phone] || ""}
        onChange={(e) => console.log(e.target.value)}
        id={phone}
      />
    </div>
  );
}
