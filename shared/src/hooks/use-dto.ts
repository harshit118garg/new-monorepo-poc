import { useState } from "react";

export default function useDTO<T>(initialDTO: T) {
  const [dto, setDTO] = useState<T>(initialDTO);

  const updateChildDTO = (childDTOName: string, childDTO: any) => {
    setDTO((prev: T) => ({
      ...prev,
      [childDTOName]: childDTO,
    }));
  };

  const updateDTO = (updatedDTO: T) => {
    setDTO(updatedDTO);
  };

  const clearDTO = () => {
    setDTO(initialDTO);
  };

  return { dto, setDTO, updateChildDTO, updateDTO, clearDTO };
}
