import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";

import { Edit2, Plus, Trash, Info } from "lucide-react";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { FormLevel } from "./form-level";
import { useState } from "react";
import type { Level } from "../data/schema";

import { useLevelDelete } from "../hooks/use-level-mutations";
import { confirm } from "@/modules/shared/components/confirm";
import { Can } from "@/modules/ability/can";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import LEVEL_IMG from "@/assets/img/level.png";
import { useLevels } from "../hooks/use-levels";

/* const LevelCard = () => {


  return (
    <>
      <CardDescription>0 usuarios</CardDescription>

      <div className="flex gap-1">
        {slicedLevels.map((user) => (
          <Tooltip key={user.id}>
            <TooltipTrigger>
              <Avatar className="w-8 h-8 border-background  border-2 ">
                <AvatarFallback className="text-xs">
                  <User2Icon size={20} />
                </AvatarFallback>
              </Avatar>
            </TooltipTrigger>
            <TooltipContent className="text-xs">{user.name}</TooltipContent>
          </Tooltip>
        ))}

        {userLevels.length > 3 && (
          <Avatar className="w-8 h-8 -ml-4 border-background border-2">
            <AvatarFallback className="text-xs">+3</AvatarFallback>
          </Avatar>
        )}
      </div>
    </>
  );
}; */

const LevelsList = () => {
  const [openDialog, setOpenDialog] = useState(false);
  const [selectedLevel, setSelectedLevel] = useState<Level | undefined>(
    undefined,
  );

  const levelsQuery = useLevels();
  const { levelDeleteMutation } = useLevelDelete();

  if (levelsQuery.isLoading) return <div>Cargando...</div>;
  if (levelsQuery.isError) return <div>Error...</div>;

  const levels = levelsQuery.data ?? [];

  const handleOpenLevel = (level?: Level) => {
    setSelectedLevel(level);
    setOpenDialog(true);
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

      <ul className="flex flex-wrap gap-2 ">
        {levels.map((level) => (
          <Card
            key={level.id}
            className="w-full flex-[1_1_350px] min-h-[12rem] relative"
          >
            <CardContent className="flex justify-between items-center pt-6">
              <div className="grid w-full items-center gap-4">
                <p className="flex-1 h-full">
                  {level.name}

                  <Tooltip>
                    <TooltipTrigger>
                      <Info className="inline size-4 ml-2" />
                    </TooltipTrigger>

                    <TooltipContent className="max-w-96">
                      {level.description}
                    </TooltipContent>
                  </Tooltip>
                </p>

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

              <img
                src={level.resource?.url}
                alt=""
                className="size-40 object-contain"
              />
            </CardContent>
          </Card>
        ))}

        <Can I="CREAR" a="ROL">
          <Card className="w-full flex-[1_1_350px] relative min-h-[12rem]">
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
                    Crear un nuevo nivel de satisfacción para los clientes si no
                    existe uno
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </Can>
      </ul>
    </>
  );
};
export default LevelsList;
