import {
  ref,
  getDownloadURL,
  uploadBytes,
  deleteObject,
} from "firebase/storage";

import { FirebaseStorage } from "@/firebase";
import resourceService from "@/modules/resources/services/resource-service";
import { Resource } from "@/modules/resources/data/schema";

export type StorageFolder = "images";

/**
 * Upload a file to Firestore and returns the  selected file's url.
 * @param {string} file - File object.
 * @param {number} extraName - Array of extra names to be concatenated at the beginning of the file name.
 * @param {number} storage - Storage path -> images | payments. default images
 * @returns {string} - URL of the uploaded file.
 */

type Params = {
  file: File;
  extraName?: string[];
  storage?: StorageFolder;
};

const onUploadFile = async (params: Params): Promise<Resource> => {
  const { extraName = [], file, storage } = params;

  const storageRef = ref(FirebaseStorage, `${storage}/`);
  const fullFileName = `${extraName.join(
    "-",
  )}__${new Date().getTime()}__${file.name.replaceAll(" ", "-")}`.replaceAll(
    "/",
    "-",
  );

  const storageReference = ref(storageRef, fullFileName);

  await uploadBytes(storageReference, file, { contentType: file.type });

  const url = await getDownloadURL(storageReference);

  const resourceFile = {
    name: file.name,
    url,
    ref: `${storage}/${fullFileName}`,
    mimeType: file.type,
    state: true,
  };
  const id = await resourceService.create(resourceFile);

  return {
    ...resourceFile,
    id,
  };
};

const onDeleteFile = async (refFile: string) => {
  const storageRef = ref(FirebaseStorage, refFile);
  await deleteObject(storageRef);
  return true;
};

export default {
  onUploadFile,
  onDeleteFile,
};
