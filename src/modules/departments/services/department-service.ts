import {
  addDoc,
  collection,
  doc,
  getDoc,
  getDocs,
  orderBy,
  query,
  setDoc,
  updateDoc,
  where,
  documentId,
} from "firebase/firestore";
import type { Department, DepartmentWithoutId } from "../data/schema";
import { FirebaseDB } from "@/firebase";
import { sanitizeData } from "@/lib/sanitize-data";
import type { FirebaseParamsQuery } from "@/modules/shared/types/firebase-params-query";
import userService from "@/modules/users/services/user-service";

const FIREBASE_KEY = "Departments";

const getAll = async (params?: FirebaseParamsQuery<Department>) => {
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

    const data = Promise.all(
      snapshot.docs.map(async (doc) => {
        const data = doc.data() as Department;

       /*  const userHead = data.idUserHead
          ? await userService.getById(data.idUserHead || "")
          : undefined; */

        return {
          ...data,
          id: doc.id,
        } as Department;
      }),
    );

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

  const data = snapshot.data() as Department;

  return {
    ...data,
    id: snapshot.id,
  } as Department;
};

/* const getUsersByRole = async (idRol: string) => {
  console.log("🚀 ~ getUsersByRole ~ idRol:", idRol);
  const dataRef = collection(FirebaseDB, FIREBASE_KEY);
  const querySnapshot = query(dataRef, where("idRol", "==", idRol));

  const snapshot = await getDocs(querySnapshot);

  const data = snapshot.docs.map((doc) => {
    const data = doc.data() as Department;

    return {
      ...data,
      id: doc.id,
    } as Department;
  });
  console.log("🚀 ~ data ~ data:", data);

  return data;
}; */

const create = async (data: DepartmentWithoutId) => {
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

const update = async (values: Partial<Department>) => {
  if (!values.id) return;

  const {id, ...data} = values
  try {
    await updateDoc(doc(FirebaseDB, FIREBASE_KEY, id), sanitizeData(data));
    return id;
  } catch (e: any) {
    console.log("🚀 ~ create ~ e:", e);
    throw e;
  }
};

const setData = async (values: Department) => {
  const { id, ...data } = values;
  try {
    await setDoc(doc(FirebaseDB, FIREBASE_KEY, id), sanitizeData(data));
    return values.id;
  } catch (e: any) {
    console.log("🚀 ~ create ~ e:", e);
    throw e;
  }
};

const remove = async (id: string) => {
  try {
    const docRef = doc(FirebaseDB, FIREBASE_KEY, id);
  //  await deleteDoc(docRef);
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
  create,
  update,
  setData,
  remove
};
