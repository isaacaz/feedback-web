import { Skeleton } from "@/components/ui/skeleton";
import { useLevels } from "../hooks/use-levels";
import { Img } from "react-image";

/* 
Form to satisfactions survey for customers
*/
type Props = {
  onSendSatisfaction?: () => void;
};
const LevelsList: React.FC<Props> = ({ onSendSatisfaction }) => {
  const levelsQuery = useLevels();

  if (levelsQuery.isLoading) return <div>Cargando...</div>;
  if (levelsQuery.isError) return <div>Error...</div>;
  // vcustomer satisfaction survey with 3 leves, poor, regular and good
  const levels = levelsQuery.data ?? [];

  return (
    <>
      {/*   <SuccessAnimation /> */}
      <ul className="flex flex-wrap gap-12 w-full items-center justify-center">
        {levels.map((level) => (
          <button type="button" key={level.id} onClick={onSendSatisfaction}>
            <div className=" rounded-full p-4 flex justify-center">
              <Img
                src={level.resource?.url || ""}
                alt={level.name}
                loader={<Skeleton className="size-40 rounded-full " />}
                className="size-40 object-contain"
              />
            </div>

            <p className="text-center mt-5 text-white font-semibold text-4xl">
              {level.name}
            </p>
          </button>
        ))}
      </ul>
    </>
  );
};
export default LevelsList;
