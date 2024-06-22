import { ContentLayout } from "@/components/admin-panel/content-layout";
import { Button } from "@/components/ui/button";
import { database_departments, database_levels, database_upds, database_users_adm, database_users_becarios } from "@/data/mockup/users-mock";
import departmentService from "@/modules/departments/services/department-service";
import { dummyRatings } from "@/modules/ratings/data/dummy";
import ratingService from "@/modules/ratings/services/rating-service";
import userService from "@/modules/users/services/user-service";
import { addMonths, addYears, startOfMonth, subDays, subMonths, subYears } from "date-fns";

const devices = [
  {
    id: "7rR890GYpa53ehbh1gjD",
    idUser: "ifHThqgvXZzcENEhcass",
    deviceName: "POCO F5",
    name: "Caja1",
    status: "Activo",
    idDepartment: "gufsZpuqsRFRWRNrzJqq",
    date: "2024-05-24T14:22:05.921Z",
  },
  {
    id: "H6OOciTAMGwnqrGXhsEK",
    idDepartment: "WuGsQh6QxhYLB0YUcHdW",
    date: "2024-05-24T13:06:48.879Z",
    deviceName: "sdk_gphone64_x86_64",
    status: "Activo",
    name: "Nuevo 2",
    idUser: "1mhaOCdDPcI3XfVfcKac",
  },
];

const levels = [
  {
    name: "Muy insatisfecho",
    idResource: "fZN34H3mq3ppVuikPatO",
    scale: 1,
    description: "Experiencia decepcionante, problemas graves.",
    state: true,
    id: "O0E36TGZgpeajhr4SUuV",
  },
  {
    description: "Experiencia insatisfactoria, algunos problemas.",
    name: "Insatisfecho",
    scale: 2,
    idResource: "b6j01AnMz7w9ffEzjZyu",
    state: true,
    id: "0mj3wNqnTFt2MsvIXW8Z",
  },
  {
    scale: 3,
    state: true,
    name: "Neutral",
    description: "Experiencia ni buena ni mala, indiferente.",
    idResource: "0i2MkMNz1gEbVemsxn11",
    id: "cjtXFoweCyOqJ3TmTxYf",
  },
  {
    scale: 4,
    idResource: "VD0GqkV3b9TLgGdLGQhb",
    state: true,
    name: "Satisfecho",
    description: "Experiencia satisfactoria, cumplió expectativas.",
    id: "b9gtiLmrsEB5LxXpzBK8",
  },
  {
    id: "8GVN08Mp28ItrGznI3Zg",
    idResource: "0qnUBtQeciUBXua0Djqt",
    scale: 5,
    description: "Experiencia excelente, superó expectativas ampliamente.",
    state: true,
    name: "Muy satisfecho",
  },
];

const departments = [
  {
    location: "",
    head: "Dante Aroas Tarifa",
    description: "Departmento de registro",
    name: "Registro",
    id: "4ELa0wetjTdt1LlKS8iv",
  },
  { name: "Marketing", head: "Jose viracocha", id: "WuGsQh6QxhYLB0YUcHdW" },
  {
    description: "departmanto de caja",
    head: "Isaac Aguilera",
    name: "Caja",
    location: "Primer Piso",
    id: "gufsZpuqsRFRWRNrzJqq",
  },
  {
    name: "Sistemas",
    description: "Departamento de Infraestura y Soporte",
    head: "Gonzalo",
    location: "4to Piso Bloque A",
    id: "vF4T67kApQFcFNDOapwL",
  },
];

const users = [
  {
    idRol: "DiNAHXXF0szLxHdyzHTG",

    position: "Superbecario Sistemas",
    provider: "google.com",
    idDepartment: "WuGsQh6QxhYLB0YUcHdW",
    name: "Dante Emanuel Arias Tarifa",
    email: "danteariastarifa@gmail.com",
    id: "1mhaOCdDPcI3XfVfcKac",
  },
  {
    idDepartment: "4ELa0wetjTdt1LlKS8iv",
    idRol: "DiNAHXXF0szLxHdyzHTG",
    provider: "microsoft.com",
    id: "Av17XzvXEUmKLYazO74k",
    name: "Dantesito",
    position: "SuperBecario",
    email: "tj.dante.arias.t@upds.net.bo",
  },
  {
    provider: "google.com",
    name: "Dante CAJA",
    idRol: "DiNAHXXF0szLxHdyzHTG",
    id: "clPTfBaUzYHNtg4wLk4y",
    idDepartment: "gufsZpuqsRFRWRNrzJqq",
    email: "dantebubu44@gmail.com",
  },
  {
    id: "ifHThqgvXZzcENEhcass",
    provider: "microsoft.com",
    idDepartment: "gufsZpuqsRFRWRNrzJqq",
    position: "SUPER",
    name: "DANTE CAJA 2",
    idRol: "DiNAHXXF0szLxHdyzHTG",
    email: "dante.arias@upds.edu.bo",
  },
  {
    provider: "microsoft.com",
    name: "Isac",
    id: "oCoIBoYAiNDmRFh1AgBS",
    idDepartment: "WuGsQh6QxhYLB0YUcHdW",
    email: "isaac.aguilera@upds.edu.bo",
    position: "JEFE",
    idRol: "DiNAHXXF0szLxHdyzHTG",
  },
];

const modelRatingExample = [
  {
    levelName: "Muy satisfecho",
    idLevel: "8GVN08Mp28ItrGznI3Zg",
    idUser: "1mhaOCdDPcI3XfVfcKac",
    scale: 5,
    departmentName: "Marketing",
    date: "2024-05-24T14:22:05.921Z",
    idDevice: "H6OOciTAMGwnqrGXhsEK",
    userName: "Dante Emanuel Arias Tarifa",
    id: "SRJcXxIHPV9j3jc1Jp79",
  },
  {
    idDevice: "7rR890GYpa53ehbh1gjD",
    userName: "DANTE CAJA 2",
    scale: 4,
    departmentName: "Caja",
    date: "2024-05-24T14:22:05.921Z",
    levelName: "Satisfecho",
    idLevel: "b9gtiLmrsEB5LxXpzBK8",
    idUser: "ifHThqgvXZzcENEhcass",
    id: "Yf09FACcRH0Q704CWPlh",
  },
  {
    userName: "DANTE CAJA 2",
    idDevice: "7rR890GYpa53ehbh1gjD",
    levelName: "Muy satisfecho",
    idUser: "ifHThqgvXZzcENEhcass",
    idLevel: "8GVN08Mp28ItrGznI3Zg",
    scale: 5,
    departmentName: "Caja",
    date: "2024-05-24T14:22:05.921Z",
    id: "FzFFno5cUac4OklkeRKk",
  },
  {
    date: "2024-05-24T14:22:05.921Z",
    levelName: "Insatisfecho",
    idDevice: "7rR890GYpa53ehbh1gjD",
    scale: 2,
    idUser: "ifHThqgvXZzcENEhcass",
    userName: "DANTE CAJA 2",
    idLevel: "0mj3wNqnTFt2MsvIXW8Z",
    departmentName: "Caja",
    id: "pO52LBDKdSxPE4CeFG34",
  },
];

export default function DashboardPage() {
  /*   const ratingQ = useRatings();
    const data = ratingQ.data;
    console.log(data); */

  const generateRatingData = (n: number) => {
    const getRandomElement = <T,>(arr: T[]) =>
      arr[Math.floor(Math.random() * arr.length)];

    const getRandom = (max: number) => Math.floor(Math.random() * max);

    const getRandomDate = (start: Date, end: Date): Date => {
      const date = new Date(
        start.getTime() + Math.random() * (end.getTime() - start.getTime()),
      );
      return date;
    };

    const generateRandomRating = () => {
      const randomDevice = getRandomElement(devices);
      const randomLevel = getRandomElement(levels);
      const filterUsers = users.filter(
        (x) => x.idDepartment === randomDevice.idDepartment,
      );
      const randomUser = filterUsers[getRandom(filterUsers.length)];

      const department = departments.find(
        (dep) => dep.id === randomUser.idDepartment,
      );

      const startDate = subYears(new Date(), 1);
      const endDate = addYears(new Date(), 1);
      const randomDate = getRandomDate(startDate, endDate);

      return {
        idDevice: randomDevice.id,
        userName: randomUser.name,
        scale: randomLevel.scale,
        departmentName: department ? department.name : "Unknown",
        date: randomDate,
        levelName: randomLevel.name,
        idLevel: randomLevel.id,
        idUser: randomUser.id,
        idDepartment: department ? department.id : "Unknown",
      };
    };

    for (let i = 0; i < n; i++) {
      ratingService.create(generateRandomRating());
    }

    return true;
  };

  function generateCustomId(length = 20) {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    let id = '';
    for (let i = 0; i < length; i++) {
      id += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return id;
  }

  const getDepartments = () => {
    const setDepartments = new Set<string>();

    database_upds.forEach((rating) => {
      setDepartments.add(rating.area);
    })

    const departments = Array.from(setDepartments);

    const newDeparments = departments.map((department) => {
      return {
        id: generateCustomId(),
        name: department,
        head: "",
        description: `Departamento de ${department}`,
        location: "",
        idHead: "",
      }
    })
    console.log("🚀 ~ newDeparments ~ newDeparments:", newDeparments)

  }

  const getUsersBecarios = () => {
    const normalUsers = database_upds.filter((rating) => rating.tipo === "Aprendizaje");


    const users = normalUsers.map((user) => {
      const nameSplit = user.name.split(" ");
      let names = `${nameSplit[0]} ${nameSplit[1]}`
      let lastNames = `${nameSplit[2]} ${nameSplit[3]}`

      if (nameSplit.length === 2) {
        names = nameSplit[0]
        lastNames = nameSplit[1]
      }

      const email = `${names.split(" ")[0]}.${lastNames.split(" ")[0]}@upds.edu.bo`

      return {
        id: generateCustomId(),
        name: user.name,
        email,
        idDepartment: database_departments.find((dep) => dep.name === user.area)?.id || "",
        idRol: "codigo_rol",
        position: "Becario",
        provider: "",
      }
    })
    console.log("🚀 ~ users ~ users:", users)
  }

  const getUsersAdministrativos = () => {
    const normalUsers = database_upds.filter((rating) => rating.tipo === "Adm");


    const users = normalUsers.map((user) => {
      const nameSplit = user.name.split(" ");
      let names = `${nameSplit[0]} ${nameSplit[1]}`
      let lastNames = `${nameSplit[2]} ${nameSplit[3]}`

      if (nameSplit.length === 2) {
        names = nameSplit[0]
        lastNames = nameSplit[1]
      }

      const email = `${names.split(" ")[0]}.${lastNames.split(" ")[0]}@upds.edu.bo`

      return {
        id: generateCustomId(),
        name: user.name,
        email,
        idDepartment: database_departments.find((dep) => dep.name === user.area)?.id || "",
        idRol: "codigo_rol",
        position: "Becario",
        provider: "",
      }
    })
    console.log("🚀 ~ users ~ users:", users)
  }

  const fillDepartments = () => {
    const departments = database_departments;

    departments.forEach((department) => {
      departmentService.setData(department)
    })
  }

  const fillUsers = () => {
    /* const becarios = database_users_adm;
    const newBecairo = becarios.map((becario) => ({
      ...becario,
      email: becario.email.toLowerCase(),
    }))

    console.log("🚀 ~ newBecairo ~ newBecairo:", newBecairo) */
    const users = [...database_users_becarios, ...database_users_adm];

    users.forEach((user) => {
      //@ts-ignore
      userService.setData(user)
    })
  }

  const deleteFilledUsers = () => {
    const users = [...database_users_becarios, ...database_users_becarios];

    users.forEach((user) => {
      //@ts-ignore
      userService.remove(user.id)
    })
  }

  function getRandomDate(start: Date, end: Date) {
    return new Date(start.getTime() + Math.random() * (end.getTime() - start.getTime()));
  }

  const fillRatings = (n: number) => {

    const ratings = [];

    // Obtener fechas límite para los ratings (entre hace 4 meses y 1 mes en adelante)
    const today = new Date();
    const fourMonthsAgo = startOfMonth(today);
    const oneMonthAhead = today;

    for (let i = 0; i < n; i++) {
      // Escoger aleatoriamente un nivel y usuario para la calificación
      const level = database_levels[Math.floor(Math.random() * database_levels.length)];
      const user = database_users_becarios[Math.floor(Math.random() * database_users_becarios.length)];

      // Obtener departamento del usuario
      const department = database_departments.find(dep => dep.id === user.idDepartment);

      // Generar una fecha aleatoria dentro del rango establecido
      const date = getRandomDate(fourMonthsAgo, oneMonthAhead);

      // Construir el objeto de calificación conforme al esquema
      const rating = {
        idLevel: level.id,
        idDevice: 'dispositivo_dummy', // Puedes ajustar esto según necesites
        idUser: user.id,
        date,
        userName: user.name,
        departmentName: department ? department.name : 'Unknown',
        levelName: level.name,
        scale: level.scale,
        idDepartment: department ? department.id : 'Unknown',
      };

      ratingService.create(rating);
    }



  }

  const getRatings = async () => {
    const ratings = await ratingService.getAll();

    console.log(ratings);
  }
  const getBecariosBackend = async () => {
    const users = await userService.getAll({
      where: [
        {
          field: "idRol",
          operator: "==",
          value: "t6Ic5KQyjQD8l7jnZ6Wy"
        }
      ]
    })
    console.log(users.map(({ rol, ...rest }) => ({ ...rest })));
  }

  const fixRatings = async () => {
    const ratings = dummyRatings.map((rating) => {
      const depId = database_departments.find((dep) => dep.name === rating.departmentName)?.id || "";

      /* ratingService.update({
        id: rating.id,
        idDepartment: depId ? depId : "Unknown"
      }) */

      return {
        ...rating,
        idDepartment: depId
      }
    })

  }

  return (
    <ContentLayout
      title="Dashboard"
      breadcrumbItems={[
        {
          title: "Inicio",
          link: "/",
        },

        {
          title: "Dashboard",
          link: "/dashboard",
        },
      ]}
    >
      <Button disabled onClick={getDepartments}>GET DEPARTMENTS</Button>
      <Button disabled onClick={getUsersBecarios}>GET USERS BECARIOS</Button>
      <Button disabled onClick={getBecariosBackend}>GET USERS BECARIOS BACKEND</Button>
      <Button disabled onClick={getUsersAdministrativos}>GET USERS ADMINISTRATIVOS</Button>
      <Button disabled onClick={fillDepartments}>FILL DEPARTMENTS</Button>
      <Button disabled onClick={fillUsers}>FILL USERS</Button>
      <Button disabled onClick={deleteFilledUsers}>DELETE FILLED USERS</Button>
      <Button disabled onClick={() => fillRatings(3000)}>FILL RATINGS</Button>
      <Button disabled onClick={getRatings}>GET RATINGS</Button>
      <Button disabled onClick={fixRatings}>FIX RATINGS</Button>
      {/*  <Button
        onClick={() => {
          //  generateRatingData(200);
          const filteData = dummyRatings.filter((rating) => rating.departmentName === "Sistemas" && rating.scale !== 5)
          console.log("🚀 ~ DashboardPage ~ filteData:", filteData)
          //Muy satisfecho"
          //8GVN08Mp28ItrGznI3Zg
          filteData.forEach((rating) => {
            // ratingService.update({
            //   id: rating.id,
            //   idLevel: "8GVN08Mp28ItrGznI3Zg",
            //   levelName: "Muy satisfecho",
            //   scale: 5,
            // }) 
          })
        }}
      >
        UNLINK
      </Button> */}
    </ContentLayout>
  );
}
