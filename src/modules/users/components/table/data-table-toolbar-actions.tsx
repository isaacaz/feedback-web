import { Table } from "@tanstack/react-table";
import { Button } from "@/components/ui/button";
import { Captions, File, ListFilter } from "lucide-react";
import { Link } from "react-router-dom";
import { Can } from "@/modules/ability/can";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuPortal,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Mail, Pencil, Trash, UserPlus, UserRound } from "lucide-react";
import { useUserDelete, useUserDeleteMultiple, useUserUpdate, useUserUpdateMultiple } from "../../hooks/use-user-mutations";
import { confirm } from "@/modules/shared/components/confirm";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import type { User } from "../../data/schema";
interface DataTableViewActionsProps<TData> {
  table: Table<TData>;
}

export function DataTableToolbarActions<TData>({
  table,
}: DataTableViewActionsProps<TData>) {
  const selectedRows = table.getSelectedRowModel().flatRows.map((row) => row.original as User)

  const usersUpdateMutation = useUserUpdateMultiple()
  const usersDeleteMutation = useUserDeleteMultiple()


  const handleCreateMultipleAccount = async () => {
    if (!(await confirm({
      description: '¿Estás seguro de realizar esta acción multiple?',
    }))) return

    const updateUsers = selectedRows
      .filter(({ hasAccount }) => !hasAccount)
      .map(({ id, email }) => ({
        id,
        email,
        hasAccount: true,
        createAccount: true,
        sendEmail: true
      }))

    await usersUpdateMutation.mutateAsync(updateUsers)
  }

  const handleResendMultipleMail = async () => {
    if (!(await confirm({
      description: '¿Estás seguro de realizar esta acción?',
    }))) return

    const updateUsers = selectedRows
      .filter(({ hasAccount }) => hasAccount)
      .map(({ id, email }) => ({
        id,
        email,
        sendEmail: true
      }))

    await usersUpdateMutation.mutateAsync(updateUsers)
  }

  const handleDeleteMultipleUser = async () => {
    if (!(await confirm({
      description: '¿Estás seguro de que deseas eliminar estos usuario?',
    }))) return

    const deleteUsers = selectedRows
      .filter(({ id }) => !!id)
      .map(({ id = "", email }) => id)
    console.log("🚀 ~ handleDeleteMultipleUser ~ selectedRows:", selectedRows)

    await usersDeleteMutation.mutateAsync(deleteUsers)
  }

  if (selectedRows.length === 0) return null

  return (
    <>
      {/*       <Button variant="outline" size="sm" className="h-8 gap-1">
        <ListFilter className="h-3.5 w-3.5" />
        <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">
          Filtrar
        </span>
      </Button> */}
      <DropdownMenu>
        <DropdownMenuTrigger asChild>

          <Button size="sm" variant="outline" className="h-8 gap-1   fade-in ">
            <Captions className="h-3.5 w-3.5" />
            <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">
              Acciones
            </span>
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-56">
          <DropdownMenuSub>
            <DropdownMenuSubTrigger>
              <UserRound className="mr-2 h-4 w-4" />
              <span>Cuenta</span>
            </DropdownMenuSubTrigger>
            <DropdownMenuPortal>
              <DropdownMenuSubContent>
                <DropdownMenuItem onClick={handleCreateMultipleAccount} >
                  <Tooltip delayDuration={1000} >
                    <TooltipTrigger >
                      <UserPlus className="mr-2 h-4 w-4 inline" />
                      <span>Crear cuenta</span>
                    </TooltipTrigger>
                    <TooltipContent >
                      Crearas una cuenta para el usuario y se le enviara un correo con las credenciales de acceso
                    </TooltipContent>

                  </Tooltip>
                </DropdownMenuItem>

                <DropdownMenuItem onClick={handleResendMultipleMail} >
                  <Tooltip delayDuration={1000} >
                    <TooltipTrigger >
                      <Mail className="mr-2 h-4 w-4 inline" />
                      <span>Reenviar e-mail</span>
                    </TooltipTrigger>
                    <TooltipContent >
                      Reenviaras un correo con las credenciales de acceso al usuario
                    </TooltipContent>

                  </Tooltip>
                </DropdownMenuItem>
              </DropdownMenuSubContent>
            </DropdownMenuPortal>
          </DropdownMenuSub>

          <DropdownMenuSeparator />

          <Can I="ELIMINAR" a="USUARIO">
            <DropdownMenuItem onClick={handleDeleteMultipleUser}>
              <Trash className="mr-2 h-4 w-4" />
              Eliminar
              <DropdownMenuShortcut>⌘⌫</DropdownMenuShortcut>
            </DropdownMenuItem>
          </Can>
        </DropdownMenuContent>
      </DropdownMenu>

      {/*   <Button size="sm" variant="outline" className="h-8 gap-1   fade-in ">
        <Captions className="h-3.5 w-3.5" />
        <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">
          Acciones
        </span>
      </Button> */}
    </>
  );
}
