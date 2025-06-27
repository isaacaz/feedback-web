import { useContext } from "react";
import { AbilityContext } from "@/modules/ability/ability-context";

export function useCanAny(actions: string[], subject: string) {
  const ability = useContext(AbilityContext);
  return actions.some((action) => ability.can(action, subject));
}
