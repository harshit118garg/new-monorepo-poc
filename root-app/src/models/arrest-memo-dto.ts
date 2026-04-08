import type { DTO } from "shared";
import { RelativeInfoDTO } from "./relative-info-dto";

export const ArrestMemoFieldsName = {
    firstName: "firstName",
    lastName: "lastName",
    phone: "phone",

    relativeInfo: RelativeInfoDTO
} as const;

export const ArrestMemoDTO: DTO = {
    fieldsName: ArrestMemoFieldsName,
    defaultRules: {
        firstName: {
            type: "text",
            required: true,
            label: "First Name"
        },
        lastName: {
            type: "text",
            required: true,
            label: "Last Name",
        },
        phone: {
            type: "text",
            required: false,
            label: "Phone",
        },
    },
    submitJson: {},
    displayJson: {},    
    fieldError: {},
    helperText: {},
    dtoName: "ArrestMemoDTO",
    menuTextColor: "inherit",
}