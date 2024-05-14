const permissionsData = [
  {
    idPermissionModule: "jQSMICpXWFzRzqEkM8SR",
    name: "LISTAR_PERMISO",
    description: "Permite al usuario ver los permisos",
    type: "LISTAR",
    title: "Ver",
    id: "3bxUK5EolG6M6GDCrYO2",
  },
  {
    title: "Crear",
    name: "CREAR_PERMISO",
    description: "Permite al usuario crear permisos",
    type: "CREAR",
    idPermissionModule: "jQSMICpXWFzRzqEkM8SR",
    id: "BqkD7fBJNUp94bS7ycks",
  },
  {
    type: "ACTUALIZAR",
    idPermissionModule: "jQSMICpXWFzRzqEkM8SR",
    description: "Permite al usuario actualizar permisos",
    title: "Actualizar",
    name: "ACTUALIZAR_PERMISO",
    id: "JtCMOaHdBCHNqgdQH5NH",
  },
  {
    description: "Permite al usuario eliminar permisos",
    idPermissionModule: "jQSMICpXWFzRzqEkM8SR",
    type: "ELIMINAR",
    name: "ELIMINAR_PERMISO",
    title: "Eliminar",
    id: "VgMXYiTzdqNoZEBzA25g",
  },
];

const usersData = [
  {
    idPermissionModule: "rGT7JPNWvIYdvfIuhiIP",
    title: "Crear",
    description: "Permite al usuario crear usuarios",
    type: "CREAR",
    name: "CREAR_USUARIO",
    id: "p6gRAglsyRoV5FY8ZEnh",
  },
  {
    title: "Desactivar",
    idPermissionModule: "rGT7JPNWvIYdvfIuhiIP",
    name: "DESACTIVAR_USUARIO",
    type: "DESACTIVAR",
    description: "Permite al usuario desactivar usuarios",
    id: "DUEPLba7zSI1WfHF0Jz7",
  },
  {
    title: "Actualizar",
    type: "ACTUALIZAR",
    idPermissionModule: "rGT7JPNWvIYdvfIuhiIP",
    description: "Permite al usuario actualizar usuarios",
    name: "ACTUALIZAR_USUARIO",
    id: "IKfpbiFiNNG2eOxZH84J",
  },
  {
    idPermissionModule: "rGT7JPNWvIYdvfIuhiIP",
    title: "Ver",
    description: "Permite al usuario ver los usuarios",
    name: "LISTAR_USUARIO",
    type: "LISTAR",
    id: "JJRxkNMW46dA4wmppP6j",
  },
  {
    type: "ELIMINAR",
    title: "Eliminar",
    name: "ELIMINAR_USUARIO",
    description: "Permite al usuario eliminar usuarios",
    idPermissionModule: "rGT7JPNWvIYdvfIuhiIP",
    id: "f2Q1J95QGOt4pG3vv616",
  },
];

const rolesData = [
  {
    name: "CREAR_ROL",
    type: "CREAR",
    description: "Permite al usuario crear roles",
    title: "Crear",
    idPermissionModule: "g5j8u3DYvC9oHRBKVV9o",
    id: "I4sFCB7lZKaQAT28TrR0",
  },

  {
    description: "Permite al usuario eliminar roles",
    name: "ELIMINAR_ROL",
    type: "ELIMINAR",
    title: "Eliminar",
    idPermissionModule: "g5j8u3DYvC9oHRBKVV9o",
    id: "MDFA0LDCiFCkLBRGSxWw",
  },

  {
    description: "Permite al usuario actualizar roles",
    title: "Actualizar",
    name: "ACTUALIZAR_ROL",
    idPermissionModule: "g5j8u3DYvC9oHRBKVV9o",
    type: "ACTUALIZAR",
    id: "lD9ANfqazxHQ9xFV3jdJ",
  },
  {
    title: "Ver",
    name: "LISTAR_ROL",
    type: "LISTAR",
    idPermissionModule: "g5j8u3DYvC9oHRBKVV9o",
    description: "Permite al usuario ver los roles",
    id: "nRjC1lgXfZiZZA2InmaS",
  },
];

const permissionModuleData = [
  {
    description: "Permite al usuario crear modulos de permisos",
    name: "CREAR_PERMISO_MODULO",
    type: "CREAR",
    title: "Crear",
    idPermissionModule: "VCy6eWG2jbVfbvnNi0Uc",
    id: "b5qQBeMF4gPAhVufWnaF",
  },
  {
    name: "ELIMINAR_PERMISO_MODULO",
    title: "Eliminar",
    type: "ELIMINAR",
    idPermissionModule: "VCy6eWG2jbVfbvnNi0Uc",
    description: "Permite al usuario actualizar modulos de permisos",
    id: "dkmuMmSE48AQcPZjGFaU",
  },
  {
    type: "ACTUALIZAR",
    name: "ACTUALIZAR_PERMISO_MODULO",
    idPermissionModule: "VCy6eWG2jbVfbvnNi0Uc",
    title: "Actualizar",
    description: "Permite al usuario actualizar modulos de permisos",
    id: "elz9xqr4PNgLvCvAgncj",
  },
  {
    description: "Permite al usuario ver los modulos para los permisos",
    type: "LISTAR",
    idPermissionModule: "VCy6eWG2jbVfbvnNi0Uc",
    title: "Ver",
    name: "LISTAR_PERMISO_MODULO",
    id: "idcaDtBLFSEMIR52KyF5",
  },
];

const extraData = [
  {
    type: "LISTAR",
    name: "LISTAR_DASHBOARD",
    title: "Ver",
    description: "Permite al usuario ver el dashboard",
    idPermissionModule: "zwfltMiIqbwYbnZvlmlt",
    id: "etViftL4Mzm9l9hhbVdf",
  },
];
export const permissionsMock = [
  ...permissionsData,
  ...usersData,
  ...rolesData,
  ...permissionModuleData,
  ...extraData,
];

const arr = [
  "3bxUK5EolG6M6GDCrYO2",
  "BqkD7fBJNUp94bS7ycks",
  "JtCMOaHdBCHNqgdQH5NH",
  "VgMXYiTzdqNoZEBzA25g",
  "p6gRAglsyRoV5FY8ZEnh",
  "DUEPLba7zSI1WfHF0Jz7",
  "IKfpbiFiNNG2eOxZH84J",
  "JJRxkNMW46dA4wmppP6j",
  "f2Q1J95QGOt4pG3vv616",
  "I4sFCB7lZKaQAT28TrR0",
  "MDFA0LDCiFCkLBRGSxWw",
  "lD9ANfqazxHQ9xFV3jdJ",
  "nRjC1lgXfZiZZA2InmaS",
  "b5qQBeMF4gPAhVufWnaF",
  "dkmuMmSE48AQcPZjGFaU",
  "elz9xqr4PNgLvCvAgncj",
  "idcaDtBLFSEMIR52KyF5",
  "etViftL4Mzm9l9hhbVdf",
];
