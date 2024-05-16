import * as admin from "firebase-admin";
import { generatePassword } from "../lib/generatePassword";
import { sendMail } from "../lib/send-email";
import { TemplateEmail, generateNewUserEmail } from "../templates/email";
import { onDocumentCreated } from "firebase-functions/v2/firestore";
import CONSTANTS from "../constants/CONSTANTS";
import type { User } from "../types/user";

export const createUser = onDocumentCreated(
  "/Users/{documentId}",
  async (event) => {
    if (!event.data) return;

    const user = event.data.data() as User;
    const uid = event.data.id;

    const password = generatePassword();

    await admin.auth().createUser({
      uid,
      email: user.email,
      emailVerified: true,
      password,
    });

    const email = user.email;

    const link = await admin.auth().generateSignInWithEmailLink(email, {
      url: `${CONSTANTS.BASE_URL}/sign-in-link/${email}`,
    });

    console.log(link);

    await sendMail({
      from: "Dante",
      to: email,
      html: new TemplateEmail(generateNewUserEmail(user.name, link)).toString(),
    });

    /*     await sendMail({
      from: "Dante",
      to: email,
      html: new TemplateEmail(
        generateNewUserEmailCredentials(user.name, email, password)
      ).toString(),
    }); */
  },
);

export const sendEmailUserTest = onDocumentCreated(
  "/Test/{documentId}",
  async (event) => {
    if (!event.data) return;

    const user = event.data.data() as { email: string };

    const email = user.email;

    const link = await admin.auth().generateSignInWithEmailLink(email, {
      url: `${CONSTANTS.BASE_URL}/sign-in-link`,
    });

    console.log(link);

    await sendMail({
      from: "Dante",
      to: email,
      html: new TemplateEmail(
        generateNewUserEmail("user.name", link),
      ).toString(),
    });

    /*     await sendMail({
      from: "Dante",
      to: email,
      html: new TemplateEmail(
        generateNewUserEmailCredentials(user.name, email, password)
      ).toString(),
    }); */
  },
);
