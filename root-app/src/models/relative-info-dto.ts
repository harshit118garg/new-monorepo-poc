import type { DTO } from "shared";

export const RelativeInfoFieldsName = {
  relativeName: "relativeName",
  relativePhone: "relativePhone",
};

export const RelativeInfoDTO: DTO = {
  fieldsName: RelativeInfoFieldsName,
  defaultRules: {
    relativeName: {
      type: "text",
      required: true,
      label: "Relative Name",
    },
    relativePhone: {
      type: "text",
      required: true,
      label: "Relative Phone",
    },
  },
  submitJson: {},
  displayJson: {},
  fieldError: {},
  helperText: {},
  dtoName: "RelativeInfoDTO",
  menuTextColor: "inherit",
};
