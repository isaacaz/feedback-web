import { DotsHorizontalIcon } from "@radix-ui/react-icons";
import { Row } from "@tanstack/react-table";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuPortal,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import { userSchema } from "../../data/schema";
import { Can } from "@/modules/ability/can";
import { Link } from "react-router-dom";
import { Mail, Pencil, Trash, UserPlus, UserRound } from "lucide-react";
import { useUserDelete, useUserUpdate } from "../../hooks/use-user-mutations";
import { confirm } from "@/modules/shared/components/confirm";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

interface DataTableRowActionsProps<TData> {
  row: Row<TData>;
}

export function DataTableRowActions<TData>({
  row,
}: DataTableRowActionsProps<TData>) {
  const user = userSchema.parse(row.original);

  const userUpdateMutation = useUserUpdate();
  const userDeleteMutation = useUserDelete();

  const { email, id, hasAccount = false } = user;

  const handleCreateAccount = async () => {
    if (hasAccount) return;
    if (
      !(await confirm({
        description: "¿Estás seguro de realizar esta acción?",
      }))
    )
      return;

    await userUpdateMutation.mutateAsync({
      id,
      email,
      hasAccount: true,
      createAccount: true,
      sendEmail: true,
    });
  };

  const handleCreateAccountWithOutEmail = async () => {
    if (hasAccount) return;
    if (
      !(await confirm({
        description: "¿Estás seguro de realizar esta acción?",
      }))
    )
      return;

    await userUpdateMutation.mutateAsync({
      id,
      email,
      hasAccount: true,
      createAccount: true,
    });
  };

  const handleResendMail = async () => {
    if (!hasAccount) return;
    if (
      !(await confirm({
        description: "¿Estás seguro de realizar esta acción?",
      }))
    )
      return;

    await userUpdateMutation.mutateAsync({
      id,
      email,
      sendEmail: true,
    });
  };

  const handleDeleteUser = async () => {
    if (!id) return;
    if (
      await confirm({
        description: "¿Estás seguro de que deseas eliminar este usuario?",
      })
    ) {
      await userDeleteMutation.mutateAsync(id);
    }
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          className="flex h-8 w-8 p-0 data-[state=open]:bg-muted"
        >
          <DotsHorizontalIcon className="h-4 w-4" />
          <span className="sr-only">Open menu</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-56">
        <Can I="ACTUALIZAR" a="USUARIO">
          <DropdownMenuSub>
            <DropdownMenuSubTrigger>
              <UserRound className="mr-2 h-4 w-4" />
              <span>Cuenta</span>
            </DropdownMenuSubTrigger>
            <DropdownMenuPortal>
              <DropdownMenuSubContent>
                <DropdownMenuItem
                  disabled={hasAccount}
                  onClick={handleCreateAccount}
                >
                  <Tooltip delayDuration={1000}>
                    <TooltipTrigger>
                      <UserPlus className="mr-2 h-4 w-4 inline" />
                      <span>Crear cuenta</span>
                    </TooltipTrigger>
                    <TooltipContent>
                      Crearas una cuenta para el usuario y se le enviara un
                      correo con las credenciales de acceso
                    </TooltipContent>
                  </Tooltip>
                </DropdownMenuItem>

                <DropdownMenuItem
                  disabled={hasAccount}
                  onClick={handleCreateAccountWithOutEmail}
                >
                  <Tooltip delayDuration={1000}>
                    <TooltipTrigger>
                      <UserPlus className="mr-2 h-4 w-4 inline" />
                      <span>Crear cuenta sin notificar</span>
                    </TooltipTrigger>
                    <TooltipContent>
                      Crearas una cuenta para el usuario y no se le enviara un
                      correo.
                    </TooltipContent>
                  </Tooltip>
                </DropdownMenuItem>

                <DropdownMenuItem
                  disabled={!hasAccount}
                  onClick={handleResendMail}
                >
                  <Tooltip delayDuration={1000}>
                    <TooltipTrigger>
                      <Mail className="mr-2 h-4 w-4 inline" />
                      <span>Reenviar e-mail</span>
                    </TooltipTrigger>
                    <TooltipContent>
                      Reenviaras un correo con las credenciales de acceso al
                      usuario
                    </TooltipContent>
                  </Tooltip>
                </DropdownMenuItem>

                {/*    <DropdownMenuItem>
                <MessageSquare className="mr-2 h-4 w-4" />
                <span>Message</span>
              </DropdownMenuItem> */}
              </DropdownMenuSubContent>
            </DropdownMenuPortal>
          </DropdownMenuSub>
        </Can>

        <DropdownMenuSeparator />

        <Can I="ACTUALIZAR" a="USUARIO">
          <DropdownMenuItem asChild>
            <Link to={`/users/edit/${user.id}`}>
              <Pencil className="mr-2 h-4 w-4" />
              Editar
            </Link>
          </DropdownMenuItem>
        </Can>

        <Can I="ELIMINAR" a="USUARIO">
          <DropdownMenuItem onClick={handleDeleteUser}>
            <Trash className="mr-2 h-4 w-4" />
            Eliminar
            <DropdownMenuShortcut>⌘⌫</DropdownMenuShortcut>
          </DropdownMenuItem>
        </Can>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
