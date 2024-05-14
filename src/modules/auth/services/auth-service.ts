import { getDoc, doc } from "firebase/firestore";
import {
  signInWithEmailAndPassword,
  updatePassword,
  sendPasswordResetEmail,
  confirmPasswordReset,
  OAuthProvider,
  signInWithPopup,
  linkWithPopup,
  fetchSignInMethodsForEmail,
  EmailAuthProvider,
  isSignInWithEmailLink,
  signInWithEmailLink,
  getAuth,
} from "firebase/auth";
import permissionsService from "@/modules/permissions/services/permissions-service";
import { FirebaseAuth, FirebaseDB } from "@/firebase";
import type {
  LoginForm,
  LoginResponse,
  User,
  UserAuth,
} from "@/modules/auth/data/schema";
import roleService from "@/modules/roles/services/role-service";

const validProviders = ["microsoft.com", "google.com"];

const FIREBASE_USER_KEY = "Users";

const signIn = async (data: LoginForm): Promise<LoginResponse> => {
  const { email, password } = data;

  const response = await signInWithEmailAndPassword(
    FirebaseAuth,
    email,
    password,
  );

  const { uid } = response.user;

  const user = await getProfileByIdUser(uid);

  return {
    status: true,
    user,
  };
};

const signInWithMicrosoft = async () => {
  const provider = new OAuthProvider("microsoft.com");

  const xd = await signInWithPopup(FirebaseAuth, provider);
  console.log("🚀 ~ signInWithMicrosoft ~ xd:", xd);

  const email = xd.user.email;

  console.log("🚀 ~ signInWithMicrosoft ~ email:", email);
  if (!email) return;
  const signInMethods = await fetchSignInMethodsForEmail(FirebaseAuth, email);
  console.log("🚀 ~ signInWithMicrosoft ~ signInMethods:", signInMethods);

  if (signInMethods.includes(EmailAuthProvider.EMAIL_PASSWORD_SIGN_IN_METHOD)) {
    // La cuenta ya existe con inicio de sesión con correo electrónico
    // Vincular la cuenta de Microsoft

    const xd3 = await linkWithPopup(xd.user, provider);
    console.log("🚀 ~ signInWithMicrosoft ~ xd3:", xd3);
  } else {
    // La cuenta no existe con inicio de sesión con correo electrónico
    // Podrías manejar esto de acuerdo a tus necesidades
    alert("CUENTA NO VALIDA PARA EL SISMTEMA");
  }
};

const signInWithGoogle = async () => {
  const provider = new OAuthProvider("google.com");

  const xd = await signInWithPopup(FirebaseAuth, provider);

  const email = xd.user.email;

  if (!email) return;

  const signInMethods = await fetchSignInMethodsForEmail(FirebaseAuth, email);
  console.log("🚀 ~ signInWithGoogle ~ signInMethods:", signInMethods);

  if (signInMethods.includes(EmailAuthProvider.EMAIL_PASSWORD_SIGN_IN_METHOD)) {
    // La cuenta ya existe con inicio de sesión con correo electrónico
    // Vincular la cuenta de Microsoft

    const xd3 = await linkWithPopup(xd.user, provider);
    console.log("🚀 ~ signInWithGoogle ~ xd3:", xd3);
  } else {
    // La cuenta no existe con inicio de sesión con correo electrónico
    // Podrías manejar esto de acuerdo a tus necesidades
    alert("CUENTA NO VALIDA PARA EL SISMTEMA");
  }
};

const signInWithLink = async (email: string) => {
  if (!isSignInWithEmailLink(FirebaseAuth, window.location.href)) {
    throw new Error("El link no es válido.");
  }

  const response = await signInWithEmailLink(
    FirebaseAuth,
    email,
    window.location.href,
  );

  const { uid } = response.user;

  const user = await getProfileByIdUser(uid);

  if (validProviders.includes(user.profile.provider)) {
    const provider = new OAuthProvider(user.profile.provider);

    const currentUser = getAuth().currentUser;

    if (!currentUser) throw new Error("No user currently signed in.");

    await linkWithPopup(currentUser, provider);
  }

  return {
    status: true,
    user,
  };
};

const getProfileByIdUser = async (id: string) => {
  const dataRef = doc(FirebaseDB, FIREBASE_USER_KEY, id);

  const docSnap = await getDoc(dataRef);

  if (!docSnap.exists()) {
    const error = new Error("No se encontró un usuario");
    //@ts-expect-error code is not in the Error type
    error.code = "user/not-found";

    throw error;
  }

  const user = docSnap.data() as User;

  const rol = await roleService.getById(user.idRol);

  if (!rol) {
    const error = new Error("No se encontró un rol");
    //@ts-expect-error code is not in the Error type
    error.code = "role/not-found";

    throw error;
  }

  const permissions = await permissionsService.getByArrayIds(rol.idPermissions);

  const can: { [key: string]: string[] } = {};

  permissions.forEach((permission) => {
    const moduleName = permission?.permissionModule?.name ?? "UNKNOWN";

    if (!can[moduleName]) {
      can[moduleName] = [];
    }

    can[moduleName].push(permission.type);
  });

  return {
    ...user,
    profile: {
      idRol: rol.id,
      rol: {
        ...rol,
      },
      provider: user.provider,
    },
    can,
  } as UserAuth;
};

const resetPassword = async (email: string) => {
  await sendPasswordResetEmail(FirebaseAuth, email);

  return "Se ha enviado un correo para restablecer tu contraseña correctamente!";
};

const changePassword = async (newPassword: string) => {
  const user = FirebaseAuth.currentUser;

  if (user) {
    await updatePassword(user, newPassword);
  } else {
    throw new Error("No user currently signed in.");
  }
};

const changePasswordReset = async (newPassword: string) => {
  const params = new URLSearchParams(window.location.search);
  const oobCode = params.get("oobCode");

  if (!oobCode) {
    throw new Error("No oobCode provided.");
  }

  await confirmPasswordReset(FirebaseAuth, oobCode, newPassword);

  return "Se ha cambiado la contraseña correctamente!";
};

const signOut = async () => {
  return await FirebaseAuth.signOut();
};

export default {
  signIn,
  signInWithMicrosoft,
  signInWithGoogle,
  signInWithLink,
  getProfileByIdUser,
  signOut,
  resetPassword,
  changePassword,
  changePasswordReset,
};
