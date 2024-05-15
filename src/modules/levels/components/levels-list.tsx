import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Edit2, User2Icon, Plus, Trash, HelpCircle, Info } from "lucide-react";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { FormPermissionRol } from "./form-permission-level";
import React, { useState } from "react";
import { Level } from "../data/schema";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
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

  const [alertDialogDelete, setalertDialogDelete] = useState(false);

  if (levelsQuery.isLoading) return <div>Cargando...</div>;
  if (levelsQuery.isError) return <div>Error...</div>;

  const levels = levelsQuery.data ?? [];

  const handleOpenLevel = (level?: Level) => {
    setSelectedLevel(level);
    setOpenDialog(true);
  };

  return (
    <>
      <AlertDialog open={alertDialogDelete} onOpenChange={setalertDialogDelete}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Confirmacion</AlertDialogTitle>
            <AlertDialogDescription>
              ¿Estas seguro de que deseas eliminar este registro?
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancelar</AlertDialogCancel>
            <AlertDialogAction>xd</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      <Dialog open={openDialog} onOpenChange={setOpenDialog}>
        <DialogContent className="max-w-none w-full md:w-[70%] max-h-[90%] overflow-y-auto p-0">
          <FormPermissionRol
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
            className="w-full flex-[1_1_350px] min-h-[12rem]"
          >
            <CardHeader className="flex flex-row items-center justify-between h-16">
              HOLA
            </CardHeader>
            <CardContent>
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
                      className="w-fit flex gap-2 "
                      onClick={() => handleOpenLevel(level)}
                    >
                      <Edit2 size={15} />
                    </Button>
                  </Can>

                  <Can I="ELIMINAR" a="ROL">
                    <Button
                      variant="destructive"
                      className="w-fit flex gap-2 "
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
            </CardContent>
          </Card>
        ))}

        <Can I="CREAR" a="ROL">
          <Card className="w-full flex-[1_1_350px] relative min-h-[12rem]">
            <CardContent className="p-6 grid  place-items-center  h-full ">
              <div className="flex flex-row justify-between items-center  w-full ">
                <div>
                  <img
                    src={LEVEL_IMG}
                    alt=""
                    className="absolute bottom-0 left-9 h-40"
                  />
                </div>

                <div className="flex flex-col items-end gap-3">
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
