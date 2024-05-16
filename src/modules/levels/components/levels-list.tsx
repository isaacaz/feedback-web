import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";

import { Edit2, Plus, Trash, Info } from "lucide-react";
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

const LevelsList = () => {
  const [openDialog, setOpenDialog] = useState(false);
  const [selectedLevel, setSelectedLevel] = useState<Level | undefined>(
    undefined,
  );

  const levelsQuery = useLevels();
  const { levelDeleteMutation } = useLevelDelete();
  const levelesScaleMutation = useLevelUpdateAllScales();

  if (levelsQuery.isLoading) return <div>Cargando...</div>;
  if (levelsQuery.isError) return <div>Error...</div>;

  const levels = levelsQuery.data ?? [];

  const handleOpenLevel = (level?: Level) => {
    setSelectedLevel(level);
    setOpenDialog(true);
  };

  // update from the cache @tanstack/react-query
  /* const onMove = (props: any) => {
    console.log("🚀 ~ onMove ~ props:", props);
    queryClient.setQueryData(["levels"], (data: Level[]) => {
      const newData = [...data];
      console.log("🚀 ~ queryClient.setQueryData ~ newData:", newData);
      return;
      const [removed] = newData.splice(activeIndex, 1);
      newData.splice(overIndex, 0, removed);
      return newData;
    });
  }; */

  const onSortChange = async (newLevels: Level[]) => {
    levelesScaleMutation.mutate(newLevels);
  };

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

      <Sortable
        value={levels}
        //</>onMove={onMove}
        onValueChange={onSortChange}
      >
        <ul className="flex flex-wrap gap-2 w-full">
          {levels.map((level) => (
            <SortableItem
              key={level.id}
              value={level.id}
              className="w-full flex-[1_1_450px] min-h-[12rem] relative "
            >
              <Card>
                <CardContent className="flex justify-between items-center pt-6">
                  <div className="grid w-full items-center gap-4">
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
                    className="size-8 absolute top-3 left-3 "
                  >
                    <DragHandleDots2Icon
                      className="size-4"
                      aria-hidden="true"
                    />
                  </SortableDragHandle>

                  <Img
                    src={level.resource?.url || ""}
                    alt=""
                    className="size-40 object-contain"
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
            <Card className="w-full flex-[1_1_450px] relative min-h-[12rem]">
              <CardContent className="grid  h-full pb-0 pl-0  ">
                <div className="flex flex-row justify-between items-center  w-full ">
                  <div className="  flex items-end">
                    <img
                      src={LEVEL_IMG}
                      alt=""
                      className="size-52 object-contain object-bottom"
                    />
                  </div>

                  <div className="flex flex-col items-end items-self-center gap-3">
                    <Button
                      className="w-fit flex gap-2 "
                      onClick={() => handleOpenLevel()}
                    >
                      Crear Nuevo <Plus size={15} />
                    </Button>

                    <p className="text-xs max-w-[9rem] text-right ">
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
