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
} from "lucide-react";

type Submenu = {
  href: string;
  label: string;
  active: boolean;
};

type Menu = {
  href: string;
  label: string;
  active: boolean;
  icon: any;
  submenus: Submenu[];
};

type Group = {
  groupLabel: string;
  menus: Menu[];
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
          icon: LayoutGrid,
          submenus: [],
        },
        {
          href: "/satisfaction-survey",
          label: "Calificación de Experiencia",
          active: pathname.includes("/satisfaction-survey"),
          icon: Smile,
          submenus: [],
        },
      ],
    },
    {
      groupLabel: "Gestión de Contenidos",
      menus: [
        /*    {
          href: "",
          label: "Niveles",
          active: pathname.includes("/posts"),
          icon: SquarePen,
          submenus: [
            {
              href: "/posts",
              label: "All Posts",
              active: pathname === "/posts",
            },
            {
              href: "/posts/new",
              label: "New Post",
              active: pathname === "/posts/new",
            },
          ],
        }, */
        {
          href: "/levels",
          label: "Niveles",
          active: pathname.includes("/levels"),
          icon: Bookmark,
          submenus: [],
        },
        {
          href: "/ratings",
          label: "Calificaciones",
          active: pathname.includes("/ratings"),
          icon: Star,
          submenus: [],
        },
        {
          href: "/reports",
          label: "Reportes",
          active: pathname.includes("/reports"),
          icon: FileSpreadsheet,
          submenus: [],
        },
        /*    {
             href: "/schedule-planning",
             label: "Horarios",
             active: pathname.includes("/schedule-planning"),
             icon: Bookmark,
             submenus: [],
           }, */
        /*  {
          href: "/tags",
          label: "Tags",
          active: pathname.includes("/tags"),
          icon: Tag,
          submenus: [],
        }, */
      ],
    },

    {
      groupLabel: "Control de Acceso",
      menus: [
        {
          href: "/devices",
          label: "Dispositivos",
          active: pathname.includes("/devices"),
          icon: Building2,
          submenus: [],
        },
        {
          href: "/departments",
          label: "Departamentos",
          active: pathname.includes("/departments"),
          icon: Building2,
          submenus: [],
        },
        {
          href: "/users",
          label: "Usuarios",
          active: pathname.includes("/users"),
          icon: Users,
          submenus: [],
        },
        {
          href: "/roles",
          label: "Roles",
          active: pathname.includes("/roles"),
          icon: ShieldX,
          submenus: [],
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
            },
            {
              href: "/permissions",
              label: "Permisos",
              active: pathname === "/permissions",
            },
          ],
        },
      ],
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
        },
      ],
    },
  ];
}
