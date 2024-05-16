/* import { type ClientUploadedFileData } from "uploadthing/types"

export interface UploadedFile<T = unknown> extends ClientUploadedFileData<T> {}

import type { UploadedFile } from "@/types" */

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import { EmptyCard } from "@/components/custom/empty-card";
import { FileUpload } from "@/modules/storage/data/schema";
import { Image } from "../ui/image";

interface UploadedFilesCardProps {
  uploadedFiles: FileUpload[];
}

export function UploadedFilesCard({ uploadedFiles }: UploadedFilesCardProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Archivos Subidos</CardTitle>
        <CardDescription>Mira los archivos subidos aqui</CardDescription>
      </CardHeader>
      <CardContent>
        {uploadedFiles.length > 0 ? (
          <ScrollArea className="pb-4">
            <div className="flex w-max space-x-2.5">
              {uploadedFiles.map((file) => (
                <div key={file.name} className="relative aspect-video w-64">
                  <Image
                    src={file.url}
                    alt={file.name}
                    preview
                    /* fill
                    sizes="(min-width: 640px) 640px, 100vw" */
                    /*   loading="lazy" */
                    className="rounded-md object-contain size-40"
                  />
                </div>
              ))}
            </div>
            <ScrollBar orientation="horizontal" />
          </ScrollArea>
        ) : (
          <EmptyCard
            title="No se subieron archivos"
            description="Sube algunos archivos para verlos aquí."
            className="w-full"
          />
        )}
      </CardContent>
    </Card>
  );
}
