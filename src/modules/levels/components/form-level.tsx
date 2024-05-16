"use client";
import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { SaveIcon, Trash, Info, InfoIcon } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Separator } from "@/components/ui/separator";
import { Heading } from "@/components/ui/heading";
import { levelSchema, type Level } from "../data/schema";

import { useNavigate } from "react-router-dom";

import { useLevelCreate, useLevelUpdate } from "../hooks/use-level-mutations";

import { BasicUploaderDemo } from "@/components/custom/basic-uploader-demo";
import { useUploadFile } from "@/hooks/use-upload-file";
import { FileUploader } from "@/components/ui/file-uploader";
import { UploadedFilesCard } from "@/components/custom/uploaded-files-card";
import { confirm } from "@/modules/shared/components/confirm";
import { useResourceDelete } from "@/modules/resources/hooks/use-resources.mutations";
import { useSetState } from "@reactuses/core";

type PermissionLevelFormValues = Level;

interface SubjectFormProps {
  initialData?: Level | null;
  navigateToListOnSubmit?: boolean;
  onSuccess?: (data: any) => void;
}

export const FormLevel: React.FC<SubjectFormProps> = ({
  initialData: initial,
  navigateToListOnSubmit,
  onSuccess,
}) => {
  const navigate = useNavigate();

  const [initialData, setInitialData] = useState(initial);

  const { levelCreateMutation } = useLevelCreate();
  const { levelUpdateMutation } = useLevelUpdate();
  const resourceDeleteMutation = useResourceDelete();

  const title = initialData ? "Editar nivel" : "Agregar nuevo nivel";
  const description = initialData ? "Editar una nivel." : "Agregar nueva nivel";
  const action = initialData ? "Guardar Cambios" : "Crear";

  const initialDataId =
    initialData && "id" in initialData ? initialData.id : null;

  const defaultValues = initialData
    ? initialData
    : {
        state: true,
        idPermissions: [],
      };

  const form = useForm<PermissionLevelFormValues>({
    resolver: zodResolver(levelSchema.omit(initialDataId ? {} : { id: true })),
    defaultValues,
  });

  const isEdit = Boolean(initialDataId) || Boolean(form.getValues("id"));
  console.log(form.formState?.errors);
  const { uploadFiles, progresses, uploadedFiles, isUploading } = useUploadFile(
    {
      clearOnCompleted: true,
      onCompleted: (images) => {
        if (!images.length) return;

        form.setValue("idResource", images[0].id);
      },
    },
  );

  const onSubmit = async (data: PermissionLevelFormValues) => {
    try {
      if (initialData) {
        onSuccess?.(await levelUpdateMutation.mutateAsync(data));
      } else {
        onSuccess?.(await levelCreateMutation.mutateAsync(data));
      }
      if (navigateToListOnSubmit) navigate("/levels");
    } catch (error: any) {
      console.log(error);
    }
  };

  const allFilesUpload = initialData?.resource
    ? [initialData.resource, ...uploadedFiles]
    : uploadedFiles;

  const onDeleteImage = async (id: string) => {
    const bodyConfirm = {
      description: "¿Estás seguro de que deseas eliminar este archivo?",
    };

    if (await confirm(bodyConfirm)) {
      await resourceDeleteMutation.mutateAsync(id);
      if (initialData?.resource) {
        setInitialData(() => ({
          ...initialData,
          resource: undefined,
        }));
      }
    }
  };

  return (
    <>
      {/*    <AlertDialog
        open={alertDialogAllPermissionsSelect}
        onOpenChange={setAlertDialogAllPermissionsSelect}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Alerta</AlertDialogTitle>
            <AlertDialogDescription>
              Estas a punto de seleccionar todos los permisos, esto puede ser
              peligroso, ¿Estás seguro de querer continuar?
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancelar</AlertDialogCancel>
            <AlertDialogAction asChild>
              <Button
                type="button"
                onClick={(e) => {
                  e.preventDefault();
                  form.setValue("idPermissions", allPermissions);
                  setAlertDialogAllPermissionsSelect(false);
                }}
              >
                Continuar
              </Button>
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog> */}

      <div className="sticky top-0 bg-background px-8 pt-8 space-y-2">
        <div className="flex items-center justify-between ">
          <Heading title={title} description={description} />
        </div>

        <Separator />
      </div>

      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className="w-full space-y-8 px-8"
        >
          <FormField
            control={form.control}
            name="name"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Nombre</FormLabel>
                <FormControl>
                  <Input
                    {...field}
                    // disabled={subjectCreateMutation.isPending}
                    placeholder="Nombre del nivel de satisfacción"
                    value={field.value || ""}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="description"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Descripcion</FormLabel>
                <FormControl>
                  <Input
                    {...field}
                    // disabled={subjectCreateMutation.isPending}
                    placeholder="Description del Nivel de satisfacción"
                    value={field.value || ""}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="description"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Imagen</FormLabel>
                <FormControl>
                  <>
                    <FileUploader
                      maxFiles={1}
                      maxSize={4 * 1024 * 1024}
                      progresses={progresses}
                      onUpload={uploadFiles}
                      disabled={isUploading}
                    />
                  </>
                </FormControl>
                <FormMessage />
                <FormDescription>
                  {"Imagen que represente el nivel de satisfaccion "}{" "}
                </FormDescription>
              </FormItem>
            )}
          />
          <UploadedFilesCard
            uploadedFiles={allFilesUpload}
            onDeleteImage={onDeleteImage}
          />

          <div className="sticky bottom-0 bg-background px-8 py-4 pr-0">
            <div className="flex justify-end items-center ">
              <div className="flex items-center gap-2">
                {initialData && (
                  <Button
                    //disabled={subjectCreateMutation.isPending}
                    disabled={false}
                    variant="destructive"
                    type="button"
                    //  onClick={() => setOpen(true)}
                  >
                    Eliminar <Trash className="h-4 w-4 ml-2" />
                  </Button>
                )}

                <Button
                  //disabled={subjectCreateMutation.isPending}
                  disabled={false}
                  type="button"
                  onClick={() => form.handleSubmit(onSubmit)()}
                >
                  {action} <SaveIcon className="h-4 w-4 ml-2" />
                </Button>
              </div>
            </div>
          </div>
        </form>
      </Form>
    </>
  );
};
