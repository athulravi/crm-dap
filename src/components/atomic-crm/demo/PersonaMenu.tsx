import { Check, RotateCcw, UserCog } from "lucide-react";
import { useState } from "react";
import {
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";

import { getCurrentPersona, PERSONAS, setCurrentPersona } from "./personas";
import { resetDemo, switchUsertourPersona } from "./usertour";

/** Demo-only "Demo persona" selector, shown inside the user menu. */
export const PersonaMenu = () => {
  const [currentId, setCurrentId] = useState(() => getCurrentPersona().id);

  const choose = (id: string) => {
    const persona = PERSONAS.find((p) => p.id === id);
    if (!persona || persona.id === currentId) return;
    setCurrentPersona(id);
    setCurrentId(id);
    switchUsertourPersona(persona);
  };

  return (
    <>
      <DropdownMenuGroup data-guide="demo-persona-menu">
        <DropdownMenuLabel className="flex items-center gap-2 text-xs text-muted-foreground">
          <UserCog className="size-3.5" />
          Demo persona
        </DropdownMenuLabel>
        {PERSONAS.map((persona) => (
          <DropdownMenuItem
            key={persona.id}
            closeOnClick={false}
            onClick={() => choose(persona.id)}
            data-guide={`demo-persona-${persona.id}`}
            className="cursor-pointer justify-between"
          >
            {persona.name}
            {persona.id === currentId ? <Check className="size-4" /> : null}
          </DropdownMenuItem>
        ))}
        <DropdownMenuItem
          onClick={resetDemo}
          data-guide="demo-reset"
          className="cursor-pointer gap-2"
        >
          <RotateCcw className="size-4" />
          Reset demo
        </DropdownMenuItem>
      </DropdownMenuGroup>
      <DropdownMenuSeparator />
    </>
  );
};
