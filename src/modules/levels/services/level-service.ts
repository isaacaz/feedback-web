import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  updateDoc,
  query,
  where,
  setDoc,
  orderBy,
  getCountFromServer,
} from "firebase/firestore";
import type { Level, LevelWithoutId } from "../data/schema";
import { FirebaseDB } from "@/firebase";
import resourceService from "@/modules/resources/services/resource-service";

const FIREBASE_KEY = "Levels";

const getAll = async () => {
  try {
    const dataRef = collection(FirebaseDB, FIREBASE_KEY);
    const querySnapshot = query(
      dataRef,
      where("state", "==", true),
      orderBy("scale"),
    );
    const snapshot = await getDocs(querySnapshot);

    const data = await Promise.all(
      snapshot.docs.map(async (doc) => {
        const data = doc.data();
        const id = doc.id;

        const resource = await resourceService.getById(data.idResource);

        return {
          ...data,
          id,
          resource,
        } as Level;
      }),
    );

    return data;
  } catch (e: any) {
    console.error("Error al obtener los datos", e);
    throw new Error("Error al obtener los datos");
  }
};

const getById = async (id: string): Promise<Level> => {
  const docRef = doc(FirebaseDB, FIREBASE_KEY, id);
  const docSnap = await getDoc(docRef);

  if (!docSnap.exists()) throw new Error("No se encontró el registro");

  const data = {
    ...docSnap.data(),
    id: docSnap.id,
  } as Level;

  return data;
};

const getTotal = async () => {
  try {
    const chatRef = collection(FirebaseDB, FIREBASE_KEY);
    const q = query(chatRef, where("state", "==", true));

    const snapshot = await getCountFromServer(q);

    return snapshot.data().count;
  } catch (error: any) {
    console.log("🚀 ~ getTotalFaqs ~ error:", error);
    throw new Error(error);
  }
};

const create = async (data: LevelWithoutId) => {
  try {
    const total = await getTotal();
    data.scale = total + 1;

    const doc = await addDoc(collection(FirebaseDB, FIREBASE_KEY), data);
    return doc.id;
  } catch (e) {
    console.log(e);
    throw new Error("Error al insertar");
  }
};

const remove = async (id: string) => {
  try {
    const docRef = doc(FirebaseDB, FIREBASE_KEY, id);
    //await deleteDoc(docRef);
    await updateDoc(docRef, {
      state: false,
    });
  } catch (error: any) {
    console.error("Error al eliminar:", error);
    throw new Error("No se pudo eliminar");
  }
};

const update = async (data: Partial<Level>) => {
  try {
    const { id, ...rest } = data;
    const docRef = doc(FirebaseDB, FIREBASE_KEY, `${id}`);
    await updateDoc(docRef, rest as any);
  } catch (error: any) {
    console.error("Error al actualizar", error);
    throw new Error("No se pudo actualizar");
  }
};

const updateAllScales = async (data: Level[]) => {
  try {
    data.forEach(async (level, index) => {
      await update({
        ...level,
        scale: index + 1,
      });
    });
  } catch (e: any) {
    console.error("Error al actualizar", e);
    throw new Error("No se pudo actualizar");
  }
};

const insertWithId = async (data: Level) => {
  if (!data.id) return;

  try {
    const dataRef = doc(FirebaseDB, FIREBASE_KEY, data.id);

    const { id, ...dataWithoutId } = data;

    await setDoc(dataRef, dataWithoutId);
  } catch (e: any) {
    console.log("🚀 ~ create ~ e:", e);
    throw e;
  }
};

export default {
  getAll,
  getById,
  getTotal,
  create,
  remove,
  update,
  insertWithId,
  updateAllScales,
};
