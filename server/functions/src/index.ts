import * as admin from "firebase-admin";
import { createUser, sendEmailUserTest } from "./modules/create-user";
import { updateUser } from "./modules/update-user";
import { deleteUser } from "./modules/delete-user";

admin.initializeApp();

export const createUserFn = createUser;
export const updateUserFn = updateUser;
export const deleteUserFn = deleteUser;

/* TEST */
export const sendEmailUserTestFn = sendEmailUserTest;
