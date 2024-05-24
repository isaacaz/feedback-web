import { lazy } from "react";
import type { RouteObject } from "react-router-dom";
/* import DeparmentsPage from "./pages";
import NewDevicePage from "./pages/new";
import EditDevicePage from "./pages/edit"; */

const DevicesPage = lazy(() => import("@/modules/devices/pages"));
/* const NewDevicePage = lazy(() => import("@/modules/devices/pages/new"));
const EditDevicePage = lazy(
  () => import("@/modules/devices/pages/edit"),
); */

const router: RouteObject = {
  path: "devices",
  children: [
    {
      path: "",
      element: <DevicesPage />,
    },
    /*  {
      path: "new",
      element: <NewDevicePage />,
    },
    {
      path: "edit/:id",
      element: <EditDevicePage />,
    }, */
  ],
};

export default router;
