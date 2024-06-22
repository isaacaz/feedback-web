import * as admin from "firebase-admin";
import { onDocumentDeleted } from "firebase-functions/v2/firestore";
import type { User } from "../types/user";

export const deleteUser = onDocumentDeleted(
  "/Users/{documentId}",
  async (event) => {
    if (!event.data) return;

    const user = event.data.data() as User;
    const uid = event.data.id;

    const { email, hasAccount } = user;

    if (!email) {
      console.log("User doesn't have an email");
      return;
    }

    if (!hasAccount) {
      console.log("User doesn't have an account");
      return;
    }

    await admin.auth().deleteUser(uid);
  },
);
