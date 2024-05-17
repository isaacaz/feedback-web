import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuPortal,
  DropdownMenuSeparator,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";
import { useConfigPageStore } from "@/store/use-config-page";
import {
  AArrowDown,
  AArrowUp,
  ALargeSmall,
  AlignJustify,
  LayoutGrid,
  Settings,
} from "lucide-react";

export function ConfigViewData() {
  const onSelect = (e: Event) => e.preventDefault();
  const { listMode, setListMode, setSizeMode, sizeMode } = useConfigPageStore();

  return (
    <DropdownMenu modal={false}>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" size="icon">
          <Settings />
        </Button>
      </DropdownMenuTrigger>

      <DropdownMenuContent className="w-56">
        <DropdownMenuLabel>Configuración</DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuGroup>
          <DropdownMenuSub>
            <DropdownMenuSubTrigger>
              {/* <UserPlus className="mr-2 h-4 w-4" /> */}
              <span>Vista </span>
            </DropdownMenuSubTrigger>
            <DropdownMenuPortal>
              <DropdownMenuSubContent>
                <DropdownMenuItem
                  onClick={() => setListMode("list")}
                  onSelect={onSelect}
                  className={cn([listMode === "list" && "bg-muted"])}
                >
                  <LayoutGrid className="mr-2 h-4 w-4" />
                  <span>Lista</span>
                </DropdownMenuItem>
                <DropdownMenuItem
                  onClick={() => setListMode("grid")}
                  onSelect={onSelect}
                  className={cn([listMode === "grid" && "bg-muted"])}
                >
                  <AlignJustify className="mr-2 h-4 w-4" />
                  <span>Cuadricula</span>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
              </DropdownMenuSubContent>
            </DropdownMenuPortal>
          </DropdownMenuSub>

          <DropdownMenuSub>
            <DropdownMenuSubTrigger>
              <span>Tamano </span>
            </DropdownMenuSubTrigger>

            <DropdownMenuPortal>
              <DropdownMenuSubContent>
                <DropdownMenuItem
                  onClick={() => setSizeMode("small")}
                  onSelect={onSelect}
                  className={cn([sizeMode === "small" && "bg-muted"])}
                >
                  <AArrowUp className="mr-2 h-4 w-4" />
                  <span>Pequeno</span>
                </DropdownMenuItem>

                <DropdownMenuItem
                  onClick={() => setSizeMode("normal")}
                  onSelect={onSelect}
                  className={cn([sizeMode === "normal" && "bg-muted"])}
                >
                  <ALargeSmall className="mr-2 h-4 w-4" />
                  <span>Normal</span>
                </DropdownMenuItem>
                <DropdownMenuItem
                  onClick={() => setSizeMode("large")}
                  onSelect={onSelect}
                  className={cn([sizeMode === "large" && "bg-muted"])}
                >
                  <AArrowDown className="mr-2 h-4 w-4" />
                  <span>Grande</span>
                </DropdownMenuItem>
              </DropdownMenuSubContent>
            </DropdownMenuPortal>
          </DropdownMenuSub>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
