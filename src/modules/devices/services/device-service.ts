import {
  addDoc,
  collection,
  doc,
  getDoc,
  getDocs,
  onSnapshot,
  query,
  updateDoc,
  where,
} from "firebase/firestore";
import type { Device, DeviceWithoutId } from "../data/schema";
import { FirebaseDB } from "@/firebase/config";
import { sanitizeData } from "@/lib/sanitize-data";
import departmentService from "@/modules/departments/services/department-service";
import { transformFirebaseData } from "@/lib/transform-firebase-data";
import userService from "@/modules/users/services/user-service";

const FIREBASE_KEY = "Devices";

const getAll = async () => {
  try {
    const dataRef = collection(FirebaseDB, FIREBASE_KEY);
    const querySnapshot = query(dataRef, where("status", "!=", "Eliminado"));
    const snapshot = await getDocs(querySnapshot);

    const data: Device[] = await Promise.all(
      snapshot.docs.map(async (doc) => {
        const data = transformFirebaseData(doc.data() as Device);

        const department = await departmentService.getById(data.idDepartment);

        const user = data.idUser ? await userService.getById(data.idUser) : undefined;

        return {
          ...data,
          department,
          user,
          id: doc.id,
        } as Device;
      })
    )

    return data;
  } catch (e: any) {
    console.log("🚀 ~ getAll ~ e:", e);
    throw e;
  }
};

const getById = async (id: string) => {
  const dataRef = doc(FirebaseDB, FIREBASE_KEY, id);
  const snapshot = await getDoc(dataRef);

  if (!snapshot.exists()) throw new Error("User not found");

  const data = snapshot.data() as Device;

  return {
    ...data,
    id: snapshot.id,
  } as Device;
};

const getByIdRealtime = (
  id: string,
  callback: (data: Device | null) => void,
) => {
  if (!id) return null

  const dataRef = doc(FirebaseDB, FIREBASE_KEY, id);

  return onSnapshot(
    dataRef,
    (snapshot) => {
      if (snapshot.exists()) {
        const data = snapshot.data() as Device;
        callback({ ...data, id: snapshot.id } as Device);
      } else {
        callback(null);
      }
    },
    (error) => {
      console.error("Error getting real-time document:", error);
    },
  );
};

const create = async (data: DeviceWithoutId) => {
  try {
    const document = await addDoc(
      collection(FirebaseDB, FIREBASE_KEY),
      sanitizeData(data),
    );
    return document.id;
  } catch (e: any) {
    console.log("🚀 ~ create ~ e:", e);
    throw e;
  }
};

const update = async (data: Partial<Device>) => {
  if (!data.id) return;

  try {
    await updateDoc(doc(FirebaseDB, FIREBASE_KEY, data.id), data);
    return data.id;
  } catch (e: any) {
    console.log("🚀 ~ create ~ e:", e);
    throw e;
  }
};

const remove = async (id: string) => {
  try {
    const docRef = doc(FirebaseDB, FIREBASE_KEY, id);
    //await deleteDoc(docRef);
    await updateDoc(docRef, {
      status: "Eliminado",
    });
  } catch (error: any) {
    console.error("Error al eliminar:", error);
    throw new Error("No se pudo eliminar");
  }
};

export default {
  getAll,
  getById,
  getByIdRealtime,
  create,
  update,
  remove
};
