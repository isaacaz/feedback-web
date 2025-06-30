import { lazy } from "react";
import { Navigate, RouteObject } from "react-router-dom";

//const NotificationsPage = lazy(() => import("../pages/notifications"));
const LoginPage = lazy(() => import("@/modules/auth/pages/login"));
const ForgotPasswordPage = lazy(
  () => import("@/modules/auth/pages/forgot-password")
);
const SignInLinkPage = lazy(() => import("@/modules/auth/pages/sign-in-link"));
const ResetPasswordPage = lazy(
  () => import("@/modules/auth/pages/reset-password")
);
const TestingPage = lazy(() => import("@/modules/testing/pages"));

const router: RouteObject[] = [
  {
    path: "/",
    element: <LoginPage />,
  },
  {
    path: "/forget-password",
    element: <ForgotPasswordPage />,
  },
  {
    path: "/sign-in-link/:email",
    element: <SignInLinkPage />,
  },
  {
    path: "/reset-password",
    element: <ResetPasswordPage />,
  },
  // {
  //   path: "testing",
  //   element: <TestingPage />,
  // },
  {
    path: "/*",
    element: <Navigate to="" />,
  },
];

export default router;
