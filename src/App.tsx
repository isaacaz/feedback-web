import { Suspense, useEffect, useMemo } from "react";
import { RouterProvider, createBrowserRouter } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import {
  Unsubscribe,
  getAuth,
  getRedirectResult,
  onAuthStateChanged,
} from "firebase/auth";

import router from "./routes/router";
import { FirebaseAuth } from "./firebase/config";

import { AbilityContext } from "./modules/ability/ability-context";
import { getAbility } from "./modules/ability/ability";
import { useAuth } from "./modules/auth/hooks/use-auth";
import { Loader } from "./modules/shared/components/loader";
import { TooltipProvider } from "@/components/ui/tooltip";

const App = () => {
  const { status, onRefresh, onLogout, user } = useAuth();

  const ability = useMemo(
    () => (status === "authenticated" ? getAbility(user?.can) : null),
    [user?.can, status]
  );

  useEffect(() => {
    const originalConsoleError = console.error;

    console.error = (...args: any[]) => {
      if (typeof args[0] === "string" && /defaultProps/.test(args[0])) {
        return;
      }

      originalConsoleError(...args);
    };

    return () => {
      console.error = originalConsoleError;
    };
  }, []);

  // biome-ignore lint/correctness/useExhaustiveDependencies: <explanation>
  useEffect(() => {
    let authState: any = null;

    if (authState) authState();

    authState = onAuthStateChanged(FirebaseAuth, async (user) => {
      if (status === "in progress") return;
      if (!user) return onLogout();
      onRefresh(user);
    });

    return () => {
      authState();
    };
  }, [status]);

  if (status === "pending") return <Loader />;

  return (
    <AbilityContext.Provider value={ability}>
      <TooltipProvider delayDuration={0}>
        <Suspense fallback={<Loader />}>
          <RouterProvider
            router={createBrowserRouter(router(status === "authenticated"), {
              basename: import.meta.env.PUBLIC_BASE_URL,
            })}
          />

          <Toaster position="bottom-right" />
        </Suspense>
      </TooltipProvider>
    </AbilityContext.Provider>
  );
};

export default App;
