import * as admin from "firebase-admin";
import { generatePassword } from "../lib/generatePassword";
import { sendMail } from "../lib/send-email";
import { TemplateEmail, generateNewUserEmail } from "../templates/email";
import { onDocumentUpdated } from "firebase-functions/v2/firestore";
import CONSTANTS from "../constants/CONSTANTS";
import type { User } from "../types/user";

export const updateUser = onDocumentUpdated(
  "/Users/{documentId}",
  async (event) => {
    if (!event.data) return;

    const db = admin.firestore();

    const user = event.data.after.data() as User;
    const uid = event.data.after.id;

    const {
      email,
      hasAccount,
      createAccount = false,
      sendEmail = false,
    } = user;

    if (!email) {
      console.log("User doesn't have an email");
      return;
    }

    if (!createAccount) {
      console.log("User doesn't want to create an account");
      return;
    }

    if (hasAccount) {
      console.log("User already has an account");
      return;
    }

    try {
      const existUser = await admin.auth().getUserByEmail(email);

      if (existUser) {
        console.log("User already exists not create account for this user");
        //await db.collection("Users").doc(uid).delete();
        return;
      }
    } catch (error: any) {
      if (error.code === "auth/user-not-found") {
        console.log(
          "Account not found, Continue with the process of creating the user",
        );
      } else {
        console.error("Error fetching user:", error);
        throw error;
      }
    }

    const password = generatePassword();

    await admin.auth().createUser({
      uid,
      email,
      emailVerified: true,
      password,
    });

    // update hasAccount field and remove createAccount field
    await db.collection("Users").doc(uid).update({
      hasAccount: true,
      createAccount: admin.firestore.FieldValue.delete(),
    });

    if (!sendEmail) return;

    const link = await admin.auth().generateSignInWithEmailLink(email, {
      url: `${CONSTANTS.BASE_URL}/sign-in-link/${email}`,
    });

    console.log(link);

    await sendMail({
      from: "Dante",
      to: email,
      html: new TemplateEmail(generateNewUserEmail(user.name, link)).toString(),
    });

    // remove sendEmail field
    await db.collection("Users").doc(uid).update({
      sendEmail: admin.firestore.FieldValue.delete(),
    });
  },
);
