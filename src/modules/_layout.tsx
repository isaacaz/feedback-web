import { useEffect } from "react"
import { useLevels } from "./levels/hooks/use-levels"
import { useAppConfigStore } from "@/store/use-app-config-store"

const Layout: React.FC<React.PropsWithChildren> = ({ children }) => {
  const levelsQuery = useLevels()
  const { setLevels } = useAppConfigStore()
  const levels = levelsQuery.data || []

  useEffect(() => {
    if (levels.length !== 0) {
      setLevels(levels)
    }
  }, [levels])

  if (levelsQuery.isLoading) return <div>Loading...</div>
  if (levelsQuery.isError) return <div>Error</div>

  return children
}
export default Layout