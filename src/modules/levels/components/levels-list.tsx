import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";

import {
  Edit2,
  Plus,
  Trash,
  Info,
  LayoutGrid,
  LayoutList,
  AlignJustify,
} from "lucide-react";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { FormLevel } from "./form-level";
import { useState } from "react";
import type { Level } from "../data/schema";

import {
  useLevelDelete,
  useLevelUpdateAllScales,
} from "../hooks/use-level-mutations";
import { confirm } from "@/modules/shared/components/confirm";
import { Can } from "@/modules/ability/can";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import LEVEL_IMG from "@/assets/img/level.png";
import { useLevels } from "../hooks/use-levels";
import { HookFormDemo } from "@/components/custom/demo-drag-drop";
import {
  Sortable,
  SortableDragHandle,
  SortableItem,
} from "@/components/ui/sortable";
import { Skeleton } from "@/components/ui/skeleton";
import { DragHandleDots2Icon } from "@radix-ui/react-icons";
import { Img } from "react-image";
import IMAGE_NOT_FOUND from "@/assets/img/image-not-found.png";
import ListSkeleton from "./list-skeleton";
import { cn } from "@/lib/utils";
import { useConfigPageStore } from "@/store/use-config-page";
import { ConfigViewData } from "./config-view-data";

const LevelsList = () => {
  const [openDialog, setOpenDialog] = useState(false);
  const [selectedLevel, setSelectedLevel] = useState<Level | undefined>(
    undefined,
  );

  const { listMode, sizeMode } = useConfigPageStore();
  const levelsQuery = useLevels();
  const { levelDeleteMutation } = useLevelDelete();
  const levelesScaleMutation = useLevelUpdateAllScales();

  const levels = levelsQuery.data ?? [];

  const handleOpenLevel = (level?: Level) => {
    setSelectedLevel(level);
    setOpenDialog(true);
  };

  const onSortChange = async (newLevels: Level[]) => {
    levelesScaleMutation.mutate(newLevels);
  };

  const cardClass = cn([
    "w-full relative ",
    listMode === "grid" && " flex-[1_1_450px]",
  ]);

  const cardContentClass = cn([
    "flex justify-between items-center pt-6 h-28",
    sizeMode === "normal" && "h-40",
    sizeMode === "large" && "h-auto",
  ]);

  if (levelsQuery.isLoading) return <ListSkeleton />;
  if (levelsQuery.isError) return <div>Error...</div>;

  return (
    <>
      <Dialog open={openDialog} onOpenChange={setOpenDialog}>
        <DialogContent className="max-w-none w-full md:w-[70%] max-h-[90%] overflow-y-auto p-0">
          <FormLevel
            initialData={selectedLevel}
            navigateToListOnSubmit={false}
            onSuccess={() => setOpenDialog(false)}
          />
        </DialogContent>
      </Dialog>
      <div className="flex  justify-end py-8">
        {/*   <Button
          size="icon"
          variant="outline"
          onClick={() => setListMode("grid")}
        >
          <LayoutGrid />
        </Button>
        <Button
          size="icon"
          variant="outline"
          onClick={() => setListMode("list")}
        >
          <AlignJustify />
        </Button> */}
        <ConfigViewData />
      </div>

      <Sortable
        value={levels}
        //</>onMove={onMove}
        onValueChange={onSortChange}
      >
        <ul
          className={cn([
            "flex  gap-2 w-full",
            listMode === "grid" && "flex-wrap",
            listMode === "list" && "flex-col",
          ])}
        >
          {levels.map((level) => (
            <SortableItem key={level.id} value={level.id} className={cardClass}>
              <Card>
                <CardContent className={cardContentClass}>
                  <div
                    className={cn([
                      "grid w-full items-center gap-4",
                      sizeMode === "small" && "ml-8",
                    ])}
                  >
                    <div className="flex-1 h-full ">
                      <span className="font-medium"> {level.name}</span>

                      <Tooltip>
                        <TooltipTrigger className="mt-0">
                          <Info className="inline size-4 ml-2" />
                        </TooltipTrigger>

                        <TooltipContent className="max-w-96">
                          {level.description}
                        </TooltipContent>
                      </Tooltip>
                    </div>

                    <div className="flex gap-2">
                      <Can I="ACTUALIZAR" a="ROL">
                        <Button
                          variant="fullghost"
                          className="w-fit flex gap-2 text-muted-foreground"
                          onClick={() => handleOpenLevel(level)}
                        >
                          <Edit2 size={15} />
                        </Button>
                      </Can>

                      <Can I="ELIMINAR" a="ROL">
                        <Button
                          variant="fullghost"
                          className="w-fit flex gap-2 text-destructive "
                          onClick={async () => {
                            if (
                              await confirm({
                                description:
                                  "¿Estas seguro de que deseas eliminar este registro?",
                              })
                            ) {
                              levelDeleteMutation.mutate(level.id ?? "");
                            }
                          }}
                        >
                          <Trash size={15} />
                        </Button>
                      </Can>
                    </div>
                  </div>

                  <SortableDragHandle
                    variant="fullghost"
                    size="icon"
                    className={cn(["size-8 absolute top-3 left-3"])}
                  >
                    <DragHandleDots2Icon
                      className="size-4"
                      aria-hidden="true"
                    />
                  </SortableDragHandle>

                  <Img
                    src={level.resource?.url || ""}
                    alt=""
                    className={cn([
                      "w-36 h-full object-contain",
                      /*   sizeMode === "small" && "size-10", */
                    ])}
                    loader={<Skeleton className="size-40 rounded-xl" />}
                    unloader={
                      <img
                        src={IMAGE_NOT_FOUND}
                        className="size-40 object-contain"
                        alt="Not found"
                      />
                    }
                  />
                </CardContent>
              </Card>
            </SortableItem>
          ))}

          <Can I="CREAR" a="ROL">
            <Card className={cardClass}>
              <CardContent className={cardContentClass}>
                <div className="flex flex-row justify-between items-center  w-full ">
                  <img
                    src={LEVEL_IMG}
                    alt=""
                    className={cn([
                      "w-48  h-full  object-contain object-bottom",
                      sizeMode === "small" && "w-36",
                      sizeMode === "normal" && "w-48",
                      sizeMode === "large" && "w-60",
                    ])}
                  />

                  <div className="flex flex-col items-end items-self-center gap-3">
                    <Button
                      className="w-fit flex gap-2 "
                      onClick={() => handleOpenLevel()}
                    >
                      Crear Nuevo <Plus size={15} />
                    </Button>

                    <p className="text-xs max-w-[55%] text-right ">
                      Crear un nuevo nivel de satisfacción para los clientes si
                      no existe uno
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </Can>
        </ul>
      </Sortable>
    </>
  );
};
export default LevelsList;
