import LevelsList from "../components/levels-list";

const LevelsPage = () => {
  return (
    <div className="p-8">
      <header className="flex-col flex gap-3 mb-8">
        <h1 className="font-bold text-3xl">Lista de Niveles de Satisfaccion</h1>
        <p>
          Los niveles de satisfacción del cliente son una herramienta que
          permite a las empresas medir la satisfacción de sus clientes con
          respecto a los productos o servicios que ofrecen.
        </p>
      </header>
      <LevelsList />
    </div>
  );
};
export default LevelsPage;
