import { useEffect } from "react"
import { useLevels } from "./levels/hooks/use-levels"
import { useAppConfigStore } from "@/store/use-app-config-store"
import { usePageStore } from "@/store/use-page-store";
import { useDepartments } from "./departments/hooks/use-departments";
import { useAbility } from "./ability/use-ability";
import { useAuth } from "./auth/hooks/use-auth";

const Layout: React.FC<React.PropsWithChildren> = ({ children }) => {
  const { setLevels, setDepartments, setSelectedDepartment, selectedDepartment } = useAppConfigStore()

  const { user } = useAuth()

  const ability = useAbility()
  const canSeeSwitch = ability.can("CAMBIAR", "DEPARTAMENTO")

  const departmentsQuery = useDepartments({
    where: canSeeSwitch ? [] : [{
      field: "id",
      operator: "==",
      value: user.idDepartment
    }],
    orderBy: [
      {
        field: "name",
        direction: "asc",
      }
    ]
  });
  const departments = departmentsQuery.data || []

  const levelsQuery = useLevels()
  const levels = levelsQuery.data || []

  useEffect(() => {
    if (levels.length !== 0) {
      setLevels(levels)
    }
  }, [levels, setLevels])

  useEffect(() => {
    if (departments.length === 0) return;
    setDepartments(departments)

    console.log("🚀 ~ useEffect ~ departments:", {
      departments,
      cond: selectedDepartment?.id
    })

    if (departments.length > 0 && !selectedDepartment?.id && !canSeeSwitch) {
      setSelectedDepartment(departments[0])
    }


  }, [departments])

  if (levelsQuery.isLoading || departmentsQuery.isLoading) return <div>Loading...</div>
  if (levelsQuery.isError || departmentsQuery.isError) return <div>Error</div>

  return children
}
export default Layout