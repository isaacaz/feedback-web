import { createUser, sendEmailUserTest } from "./modules/create-user";
import * as admin from "firebase-admin";

admin.initializeApp();

export const createUserFn = createUser;
export const sendEmailUserTestFn = sendEmailUserTest;
