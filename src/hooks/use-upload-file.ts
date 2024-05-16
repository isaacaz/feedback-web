import { getError } from "@/modules/shared/lib/get-error";
import { FileUpload } from "@/modules/storage/data/schema";
import storageService, {
  type StorageFolder,
} from "@/modules/storage/services/storage-service";
import * as React from "react";
import { toast } from "react-hot-toast";

interface UseUploadFileProps {
  storage?: StorageFolder;
  onCompleted?: (data: FileUpload[]) => void;
  clearOnCompleted?: boolean;
}

export function useUploadFile(
  { storage = "images", onCompleted, clearOnCompleted }: UseUploadFileProps = {
    storage: "images",
    clearOnCompleted: false,
  },
) {
  const [uploadedFiles, setUploadedFiles] = React.useState<FileUpload[]>([]);
  const [progresses, setProgresses] = React.useState<Record<string, number>>(
    {},
  );
  const [isUploading, setIsUploading] = React.useState<boolean>(false);

  async function uploadFiles(files: File[]) {
    setIsUploading(true);
    clearOnCompleted && setUploadedFiles([]);
    try {
      const uploaded = await Promise.all(
        files.map(async (file) => {
          let progress = 0;

          const interval = setInterval(() => {
            progress += Math.floor(Math.random() * 50) + 1;
            progress = Math.min(progress, 100);
            setProgresses((prev) => {
              return {
                ...prev,
                [file.name]: progress,
              };
            });
          }, 500);

          const uploadedFile = await storageService.onUploadFile({
            file,
            storage,
          });

          clearInterval(interval);

          setProgresses((prev) => {
            return {
              ...prev,
              [file.name]: 100,
            };
          });

          return uploadedFile;
        }),
      );

      setUploadedFiles((prev) => [...prev, ...uploaded]);
      onCompleted?.(uploaded);

      //     toast.success("Archivos subidos correctamente!");
    } catch (err: any) {
      toast.error(getError(err).msg);
    } finally {
      setIsUploading(false);
      setProgresses({});
    }
  }

  return {
    uploadedFiles,
    progresses,
    uploadFiles,
    isUploading,
  };
}
