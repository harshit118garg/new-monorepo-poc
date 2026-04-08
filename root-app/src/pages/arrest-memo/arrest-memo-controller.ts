import useDTO from "shared/src/hooks/use-dto";
import { ArrestMemoDTO } from "../../models/arrest-memo-dto";

export default function useArrestMemoController() {
  const { dto, clearDTO, updateChildDTO, updateDTO } = useDTO(ArrestMemoDTO);

  return {
    dto,
    clearDTO,
    updateChildDTO,
    updateDTO,
  };
}
