import { useAuthStore } from "@/modules/auth/store/use-auth-store";
import {
  Tag,
  Users,
  Settings,
  Bookmark,
  SquarePen,
  LayoutGrid,
  Package2,
  ShieldX,
  Building2,
  Smile,
  Star,
  FileSpreadsheet,
  Phone,
  TabletSmartphone,
  LineChart,
} from "lucide-react";

export type Submenu = {
  href: string;
  label: string;
  active: boolean;
  can?: {
    module: string;
    action: string;
  };
};

export type Menu = {
  href: string;
  label: string;
  active: boolean;
  icon: any;
  submenus: Submenu[];
  can?: {
    module: string;
    action: string;
  };
  development?: boolean;
  visible?: boolean;
};

type Group = {
  groupLabel: string;
  menus: Menu[];
  visible?: boolean;
};

/* 
{
  "REPORTE": [
    "VER_SATISFACCION_DEPARTAMENTO",
    "VER_SATISFACCION_USUARIO",
    "VER"
  ],
  "NIVEL": [
    "ACTUALIZAR",
    "VER",
    "CREAR",
    "ELIMINAR"
  ],
  "DISPOSITIVO": [
    "VER",
    "CREAR",
    "ELIMINAR",
    "ACTUALIZAR"
  ],
  "PERMISO_MODULO": [
    "CREAR",
    "ELIMINAR",
    "ACTUALIZAR",
    "VER"
  ],
  "DEPARTAMENTO": [
    "ACTUALIZAR",
    "VER",
    "CREAR",
    "CAMBIAR",
    "ELIMINAR"
  ],
  "ROL": [
    "CREAR",
    "ELIMINAR",
    "ACTUALIZAR",
    "VER"
  ],
  "PERMISO": [
    "VER",
    "CREAR",
    "ACTUALIZAR",
    "ELIMINAR"
  ],
  "USUARIO": [
    "DESACTIVAR",
    "ACTUALIZAR",
    "VER",
    "ELIMINAR",
    "CREAR"
  ],
  "DASHBOARD": [
    "VER_ANALITICAS_GENERAL",
    "VER"
  ]
}
*/
// function validate if can access to the menu

const visibleItem = (module: string, permission: string) => {
  const moduleCan = useAuthStore.getState().user.can[module];

  if (moduleCan) {
    return moduleCan.includes(permission);
  }

  return false;
};

export function getMenuList(pathname: string): Group[] {
  return [
    {
      groupLabel: "",
      menus: [
        {
          href: "/",
          label: "Dashboard",
          active: pathname.includes("/dashboard"),
          icon: LineChart,
          submenus: [],
          can: {
            module: "DASHBOARD",
            action: "VER",
          },
        },
      ],
      visible: visibleItem("DASHBOARD", "VER"),
    },
    {
      groupLabel: "Gestión de Contenidos",
      menus: [
        {
          href: "/levels",
          label: "Niveles",
          active: pathname.includes("/levels"),
          icon: Bookmark,
          submenus: [],
          can: {
            module: "NIVEL",
            action: "VER",
          },
        },
        {
          href: "/reports",
          label: "Reportes",
          active: pathname.includes("/reports"),
          icon: FileSpreadsheet,
          submenus: [],
          can: {
            module: "REPORTE",
            action: "VER",
          },
        },
      ],
      visible: visibleItem("NIVEL", "VER") || visibleItem("REPORTE", "VER"),
    },

    {
      groupLabel: "Control de Acceso",
      menus: [
        {
          href: "/devices",
          label: "Dispositivos",
          active: pathname.includes("/devices"),
          icon: TabletSmartphone,
          submenus: [],
          can: {
            module: "DISPOSITIVO",
            action: "VER",
          },
        },
        {
          href: "/departments",
          label: "Departamentos",
          active: pathname.includes("/departments"),
          icon: Building2,
          submenus: [],
          can: {
            module: "DEPARTAMENTO",
            action: "VER",
          },
        },
        {
          href: "/users",
          label: "Usuarios",
          active: pathname.includes("/users"),
          icon: Users,
          submenus: [],
          can: {
            module: "USUARIO",
            action: "VER",
          },
        },
        {
          href: "/roles",
          label: "Roles",
          active: pathname.includes("/roles"),
          icon: ShieldX,
          submenus: [],
          can: {
            module: "ROL",
            action: "VER",
          },
        },
        {
          href: "",
          label: "Permisos",
          active: pathname.includes("/posts"),
          icon: Package2,
          submenus: [
            {
              href: "/permission-modules",
              label: "Modulos",
              active: pathname === "/permissions-modules",
              can: {
                module: "PERMISO_MODULO",
                action: "VER",
              },
            },
            {
              href: "/permissions",
              label: "Permisos",
              active: pathname === "/permissions",
              can: {
                module: "PERMISO",
                action: "VER",
              },
            },
          ],
          visible:
            visibleItem("PERMISO_MODULO", "VER") ||
            visibleItem("PERMISO", "VER"),
        },
      ],
      visible:
        visibleItem("DISPOSITIVO", "VER") ||
        visibleItem("DEPARTAMENTO", "VER") ||
        visibleItem("USUARIO", "VER") ||
        visibleItem("PERMISO_MODULO", "VER") ||
        visibleItem("PERMISO", "VER"),
    },
    {
      groupLabel: "Ajustes",
      menus: [
        {
          href: "/account",
          label: "Cuenta",
          active: pathname.includes("/account"),
          icon: Settings,
          submenus: [],
          //     development: true,
        },
        // {
        //   href: "/testing",
        //   label: "Testing",
        //   active: pathname.includes("/testing"),
        //   icon: Settings,
        //   submenus: [],
        //   //    development: true,
        // },
      ],
    },
  ];
}
