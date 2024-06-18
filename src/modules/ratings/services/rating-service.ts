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
  documentId,
} from "firebase/firestore";
import type { Rating, RatingWithoutId } from "../data/schema";
import { FirebaseDB } from "@/firebase/config";
import resourceService from "@/modules/resources/services/resource-service";
import { transformFirebaseData } from "@/lib/transform-firebase-data";
import { FirebaseParamsQuery } from "@/modules/shared/types/firebase-params-query";

const FIREBASE_KEY = "Ratings";

const getAll = async (params?: FirebaseParamsQuery<Rating>) => {
  try {
    const dataRef = collection(FirebaseDB, FIREBASE_KEY);
    const queryFilters: any[] = [];

    if (params?.where) {
      params.where.forEach((filter) => {
        if (filter.field === "id") {
          queryFilters.push(where(documentId(), filter.operator, filter.value));
        } else
          queryFilters.push(where(filter.field, filter.operator, filter.value));
      });
    }

    if (params?.orderBy) {
      params.orderBy.forEach((order) => {
        queryFilters.push(orderBy(order.field, order.direction));
      });
    }

    const finalQuery = query(dataRef, ...queryFilters);

    const snapshot = await getDocs(finalQuery);

    const data = snapshot.docs.map((doc) => {
      const data = transformFirebaseData(doc.data() as Rating);
      const id = doc.id;

      return {
        ...data,
        id,
      } as Rating;
    });

    return data;
  } catch (e: any) {
    console.error("Error al obtener los datos", e);
    throw new Error("Error al obtener los datos");
  }
};

const getById = async (id: string): Promise<Rating> => {
  const docRef = doc(FirebaseDB, FIREBASE_KEY, id);
  const docSnap = await getDoc(docRef);

  if (!docSnap.exists()) throw new Error("No se encontró el registro");

  const data = {
    ...docSnap.data(),
    id: docSnap.id,
  } as Rating;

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

const create = async (data: RatingWithoutId) => {
  try {
    const doc = await addDoc(collection(FirebaseDB, FIREBASE_KEY), data);
    return doc.id;
  } catch (e) {
    console.log(e);
    throw new Error("Error al insertar");
  }
};

/* const remove = async (id: string) => {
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
}; */

type UpdateData = Partial<Rating> & { id: string };

const update = async (data: UpdateData) => {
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
  /*   remove,
  update,
  insertWithId,
  updateAllScales, */
};
