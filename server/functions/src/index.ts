import { createUser, sendEmailUserTest } from "./modules/create-user";
import * as admin from "firebase-admin";

admin.initializeApp();

export const createUserFn2 = createUser;
export const sendEmailUserTestFn2 = sendEmailUserTest;
