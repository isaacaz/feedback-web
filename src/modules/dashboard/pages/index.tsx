import { ContentLayout } from "@/components/admin-panel/content-layout";
import BreadCrumb from "@/components/custom/breadcrumb";
import PlaceholderContent from "@/components/custom/placeholder-content";
import { Button } from "@/components/ui/button";
import { dummyRatings } from "@/modules/ratings/data/dummy";
import { useRatings } from "@/modules/ratings/hooks/use-ratings";
import ratingService from "@/modules/ratings/services/rating-service";
import { addYears, subMonths, subYears } from "date-fns";
import { getAuth, unlink } from "firebase/auth";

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
      };
    };

    for (let i = 0; i < n; i++) {
      ratingService.create(generateRandomRating());
    }

    return true;
  };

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
      <Button
        onClick={() => {
          //  generateRatingData(200);
          const filteData = dummyRatings.filter((rating) => rating.departmentName === "Sistemas" && rating.scale != 5)
          console.log("🚀 ~ DashboardPage ~ filteData:", filteData)
          //Muy satisfecho"
          //8GVN08Mp28ItrGznI3Zg
          filteData.forEach((rating) => {
            /* ratingService.update({
              id: rating.id,
              idLevel: "8GVN08Mp28ItrGznI3Zg",
              levelName: "Muy satisfecho",
              scale: 5,
            }) */
          })
        }}
      >
        UNLINK
      </Button>
    </ContentLayout>
  );
}
