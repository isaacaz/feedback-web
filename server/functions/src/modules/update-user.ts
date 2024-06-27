import * as admin from "firebase-admin";
import { generatePassword } from "../lib/generatePassword";
import { sendMail } from "../lib/send-email";
import { TemplateEmail, generateNewUserEmail } from "../templates/email";
import { onDocumentUpdated } from "firebase-functions/v2/firestore";
import CONSTANTS from "../constants/CONSTANTS";
import type { User } from "../types/user";

/**
 * Function to update a user document in Firestore when it is updated.
 * This function will create a new user account in Firebase Auth if the user has an email and wants to create an account.
 */

export const updateUser = onDocumentUpdated(
  "/Users/{documentId}",
  async (event) => {
    if (!event.data) return;

    const db = admin.firestore();

    const user = event.data.after.data() as User;
    const uid = event.data.after.id;

    const { email, createAccount = false, sendEmail = false } = user;

    if (!email) {
      console.log("User doesn't have an email");
      return;
    }

    if (!createAccount && !sendEmail) {
      console.log("User doesn't want to create an account");
      return;
    }

    // Si el usuario ya tiene una cuenta pero quiere enviar el correo de nuevo se lo envia y se termina el proceso
    if (!createAccount && sendEmail) {
      const link = await admin.auth().generateSignInWithEmailLink(email, {
        url: `${CONSTANTS.BASE_URL}/sign-in-link/${email}`,
      });

      await sendMail({
        from: "Dante",
        to: email,
        html: new TemplateEmail(
          generateNewUserEmail(user.name, link),
        ).toString(),
      });

      await db.collection("Users").doc(uid).update({
        sendEmail: admin.firestore.FieldValue.delete(),
      });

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

    try {
      await admin.auth().createUser({
        uid,
        email,
        emailVerified: true,
        password,
      });

      console.log(
        `------------------------------- Accouunt created successfully for ${email} -------------------------------`,
      );
      console.log("password: ", password);
      console.log(
        "-----------------------------------------------------------------------------------------------------------------------",
      );
    } catch (error) {
      await db
        .collection("Users")
        .doc(uid)
        .update({
          hasAccount: false,
          createAccount: admin.firestore.FieldValue.delete(),
          ...(sendEmail
            ? { sendEmail: admin.firestore.FieldValue.delete() }
            : {}),
        });

      throw error;
    }

    if (!sendEmail) {
      await db.collection("Users").doc(uid).update({
        createAccount: admin.firestore.FieldValue.delete(),
      });

      return;
    }

    const link = await admin.auth().generateSignInWithEmailLink(email, {
      url: `${CONSTANTS.BASE_URL}/sign-in-link/${email}`,
    });

    await sendMail({
      from: "Dante",
      to: email,
      html: new TemplateEmail(generateNewUserEmail(user.name, link)).toString(),
    });

    await db.collection("Users").doc(uid).update({
      createAccount: admin.firestore.FieldValue.delete(),
      sendEmail: admin.firestore.FieldValue.delete(),
    });
  },
);
