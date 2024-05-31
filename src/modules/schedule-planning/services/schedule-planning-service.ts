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
import type { SchedulePlanning, SchedulePlanningWithoutId } from "../data/schema";
import { FirebaseDB } from "@/firebase/config";
import resourceService from "@/modules/resources/services/resource-service";
import { transformFirebaseData } from "@/lib/transform-firebase-data";
import type { FirebaseParamsQuery } from "@/modules/shared/types/firebase-params-query";

const FIREBASE_KEY = "SchedulePlannings";


const getAll = async (params?: FirebaseParamsQuery<SchedulePlanningWithoutId>) => {
  try {
    const dataRef = collection(FirebaseDB, FIREBASE_KEY);

    const queryFilters: any[] = [];

    if (params?.where) {
      params.where.forEach((filter) => {
        queryFilters.push(where(filter.field, filter.operator, filter.value));
      });
    }

    /* FILTER ACTIVE DATA */
    queryFilters.push(where("state", "==", true));
    console.log("🚀 ~ getAll ~ queryFilters:", queryFilters)


    const finalQuery = query(dataRef, ...queryFilters);

    const snapshot = await getDocs(finalQuery);

    const data = snapshot.docs.map((doc) => {
      const data = transformFirebaseData(doc.data() as SchedulePlanning);
      const id = doc.id;

      return {
        ...data,
        id,
      } as SchedulePlanning;
    })


    return data;
  } catch (e: any) {
    console.error("Error al obtener los datos", e);
    throw new Error("Error al obtener los datos");
  }
};

const getById = async (id: string): Promise<SchedulePlanning> => {
  const docRef = doc(FirebaseDB, FIREBASE_KEY, id);
  const docSnap = await getDoc(docRef);

  if (!docSnap.exists()) throw new Error("No se encontró el registro");

  const data = {
    ...docSnap.data(),
    id: docSnap.id,
  } as SchedulePlanning;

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

const create = async (data: SchedulePlanningWithoutId) => {
  try {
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

const update = async (data: Partial<SchedulePlanning>) => {
  try {
    const { id, ...rest } = data;
    const docRef = doc(FirebaseDB, FIREBASE_KEY, `${id}`);
    await updateDoc(docRef, rest as any);
  } catch (error: any) {
    console.error("Error al actualizar", error);
    throw new Error("No se pudo actualizar");
  }
};

export default {
  getAll,
  getById,
  getTotal,
  create,
  update,
  remove,
};
