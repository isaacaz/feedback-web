import AdminV2 from "@/modules/shared/layout/adminv2";
import EditUserPage from "@/modules/users/pages/edit";

import { lazy } from "react";
import { Navigate, RouteObject } from "react-router-dom";

/* import HomeChat from "@/modules/chat/pages";
import ChatDetail from "@/modules/chat/pages/[id]";
import DashboardPage from "@/modules/dashboard/pages";
import RolesPage from "@/modules/roles/pages";
import PermissionsPage from "@/modules/permissions/pages";
import NewPermissionPage from "@/modules/permissions/pages/new";
import PermissionModulesPage from "@/modules/permission-modules/pages";
import NewPermissionModulePage from "@/modules/permission-modules/pages/new";
import UsersPage from "@/modules/users/pages";
import NewUserPage from "@/modules/users/pages/new";
import SignInPage from "@/modules/auth/pages/login";

const Home = lazy(() => import("../pages/dashboard"));

const Faq = lazy(() => import("../pages/faq"));
const FaqForm = lazy(() => import("../pages/faq/form"));

const Announcements = lazy(() => import("../pages/announcements"));
const AcademicCalendar = lazy(() => import("../pages/academic-calendar"));

const Chat = lazy(() => import("../pages/chat"));

const Notifications = lazy(() => import("../pages/notifications")); */

// IMPORTAR ASI
const LayoutAdmin = lazy(() => import("@/modules/shared/layout/admin"));
const DashboardPage = lazy(() => import("@/modules/dashboard/pages"));
//const AnnouncementsPage = lazy(() => import("../pages/announcements"));
//const ChatPage = lazy(() => import("@/modules/chat/pages"));
//const ChatIdPage = lazy(() => import("@/modules/chat/pages/[id]"));
//const AcademicCalendarPage = lazy(() => import("../pages/academic-calendar"));
const RolesPage = lazy(() => import("@/modules/roles/pages"));
const PermissionModulesPage = lazy(
  () => import("@/modules/permission-modules/pages"),
);
const NewPermissionModulePage = lazy(
  () => import("@/modules/permission-modules/pages/new"),
);
const PermissionsPage = lazy(() => import("@/modules/permissions/pages"));
const NewPermissionPage = lazy(() => import("@/modules/permissions/pages/new"));
const UsersPage = lazy(() => import("@/modules/users/pages"));
const NewUserPage = lazy(() => import("@/modules/users/pages/new"));
//const FAQPage = lazy(() => import("../pages/faq"));
//const FAQFormPage = lazy(() => import("../pages/faq/form"));
//const NotificationsPage = lazy(() => import("../pages/notifications"));
const LoginPage = lazy(() => import("@/modules/auth/pages/login"));
const ForgotPasswordPage = lazy(
  () => import("@/modules/auth/pages/forgot-password"),
);
const SignInLinkPage = lazy(() => import("@/modules/auth/pages/sign-in-link"));
const ResetPasswordPage = lazy(
  () => import("@/modules/auth/pages/reset-password"),
);
const TestingPage = lazy(() => import("@/modules/testing/pages"));

import authRouter from "@/modules/auth/router";
import departmentRouter from "@/modules/departments/router";
import levelRouter from "@/modules/levels/router";
import satisfactionSurveyRouter from "@/modules/satisfaction-survey/router";
import deviceRouter from "@/modules/devices/router";
import ratingRouter from "@/modules/ratings/router";
import schedulePlanningRouter from "@/modules/schedule-planning/router";
import reportsRouter from "@/modules/reports/router";
import Layout from "@/modules/_layout";

import GeneralError from '@/modules/shared/errors/pages/general-error'
import NotFoundError from '@/modules/shared/errors/pages/not-found-error'
import MaintenanceError from '@/modules/shared/errors/pages/maintenance-error'

const rutasProtegidas: RouteObject[] = [
  {
    path: "/",
    // ---------------- REMPLAZAR ESTO
    // lazy: async() => ({
    //   Component: (await import("@/modules/shared/layout/admin")).default,
    // }),
    // ---------------------

    // POR ESTE NUEVO USANDO LAZY
    element: <Layout>
      <AdminV2 />
    </Layout>,

    children: [
      /*    {
           path: "",
           element: <DashboardPage />,
         }, */
      {
        path: "testing",
        element: <TestingPage />,
      },
      {
        path: "comunicados",
        //element: <AnnouncementsPage />,
      },
      {
        path: "chat",
        // element: <ChatPage />,
        children: [
          {
            path: ":id",
            //    element: <ChatIdPage />,
          },
        ],
      },
      {
        path: "calendario-academico",
        // element: <AcademicCalendarPage />,
      },
      {
        path: "roles",
        element: <RolesPage />,
      },
      {
        path: "permission-modules",
        children: [
          {
            path: "",
            element: <PermissionModulesPage />,
          },
          {
            path: "new",
            element: <NewPermissionModulePage />,
          },
        ],
      },
      {
        path: "permissions",
        children: [
          {
            path: "",
            element: <PermissionsPage />,
          },
          {
            path: "new",
            element: <NewPermissionPage />,
          },
        ],
      },
      {
        path: "users",
        children: [
          {
            path: "",
            element: <UsersPage />,
          },
          {
            path: "new",
            element: <NewUserPage />,
          },
          {
            path: "edit/:id",
            element: <EditUserPage />,
          },
        ],
      },
      departmentRouter,
      levelRouter,
      deviceRouter,
      ratingRouter,
      ///schedulePlanningRouter,
      reportsRouter
    ],
  },
  satisfactionSurveyRouter,
  { path: '/500', Component: GeneralError },
  { path: '/404', Component: NotFoundError },
  { path: '/503', Component: MaintenanceError },
  {
    path: "/*",
    element: <Navigate to="" />,
  },
];

const router = (estaLogeado: boolean) => [
  {
    path: "",
    children: estaLogeado ? rutasProtegidas : authRouter,
  },
];

export default router;
