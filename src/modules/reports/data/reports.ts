export const reportsGroup = [
  {
    groupName: "Satisfacción",
    reports: [
      {
        name: "department-satisfaction",
        title: "Índice de Satisfacción por Departamento",
        description:
          "Presenta la cantidad de votos por nivel y el promedio de satisfacción para cada departamento.",
        can: {
          module: "REPORTE",
          action: "VER_SATISFACCION_DEPARTAMENTO",
        },
      },
      {
        name: "user-satisfaction",
        title: "Índice de Satisfacción por Usuario",
        description:
          "Presenta la cantidad de votos por nivel y el promedio de satisfacción para cada usuario.",
        can: {
          module: "REPORTE",
          action: "VER_SATISFACCION_USUARIO",
        },
      },
    ],
  },
];
