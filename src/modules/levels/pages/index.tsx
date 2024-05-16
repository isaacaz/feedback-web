import { ContentLayout } from "@/components/admin-panel/content-layout";
import LevelsList from "../components/levels-list";

const breadcrumbItems = [
  {
    title: "Niveles",
    link: "/levels",
  },
];

const LevelsPage = () => {
  return (
    <ContentLayout title="Niveles" breadcrumbItems={breadcrumbItems}>
      <header className="flex-col flex gap-3 mb-8">
        <h1 className="font-bold text-3xl">Lista de Niveles de Satisfaccion</h1>
        <p>
          Los niveles de satisfacción del cliente son una herramienta que
          permite a las empresas medir la satisfacción de sus clientes con
          respecto a los productos o servicios que ofrecen.
        </p>
      </header>
      <LevelsList />
    </ContentLayout>
  );
};
export default LevelsPage;
