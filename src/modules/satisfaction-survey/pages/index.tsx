import { ContentLayout } from "@/components/admin-panel/content-layout";
import { useLocation, useNavigate } from "react-router-dom";
import { useEffect, useRef, useState } from "react";
import LevelsList from "../components/levels-list";
import { useFullscreen } from "@reactuses/core";
import { SuccessAnimation } from "../components/success-animation";
import { sleep } from "@/lib/sleep";
import { Fullscreen } from "lucide-react";
import { EnterFullScreenIcon, ExitFullScreenIcon } from "@radix-ui/react-icons";
import { Button } from "@/components/ui/button";
const awesomeBg = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100%25' height='100%25' viewBox='0 0 1600 800'%3E%3Cg %3E%3Cpath fill='%23050eff' d='M486 705.8c-109.3-21.8-223.4-32.2-335.3-19.4C99.5 692.1 49 703 0 719.8V800h843.8c-115.9-33.2-230.8-68.1-347.6-92.2C492.8 707.1 489.4 706.5 486 705.8z'/%3E%3Cpath fill='%230917ff' d='M1600 0H0v719.8c49-16.8 99.5-27.8 150.7-33.5c111.9-12.7 226-2.4 335.3 19.4c3.4 0.7 6.8 1.4 10.2 2c116.8 24 231.7 59 347.6 92.2H1600V0z'/%3E%3Cpath fill='%230e1fff' d='M478.4 581c3.2 0.8 6.4 1.7 9.5 2.5c196.2 52.5 388.7 133.5 593.5 176.6c174.2 36.6 349.5 29.2 518.6-10.2V0H0v574.9c52.3-17.6 106.5-27.7 161.1-30.9C268.4 537.4 375.7 554.2 478.4 581z'/%3E%3Cpath fill='%231227ff' d='M0 0v429.4c55.6-18.4 113.5-27.3 171.4-27.7c102.8-0.8 203.2 22.7 299.3 54.5c3 1 5.9 2 8.9 3c183.6 62 365.7 146.1 562.4 192.1c186.7 43.7 376.3 34.4 557.9-12.6V0H0z'/%3E%3Cpath fill='%23172FFF' d='M181.8 259.4c98.2 6 191.9 35.2 281.3 72.1c2.8 1.1 5.5 2.3 8.3 3.4c171 71.6 342.7 158.5 531.3 207.7c198.8 51.8 403.4 40.8 597.3-14.8V0H0v283.2C59 263.6 120.6 255.7 181.8 259.4z'/%3E%3Cpath fill='%231740ff' d='M1600 0H0v136.3c62.3-20.9 127.7-27.5 192.2-19.2c93.6 12.1 180.5 47.7 263.3 89.6c2.6 1.3 5.1 2.6 7.7 3.9c158.4 81.1 319.7 170.9 500.3 223.2c210.5 61 430.8 49 636.6-16.6V0z'/%3E%3Cpath fill='%231651ff' d='M454.9 86.3C600.7 177 751.6 269.3 924.1 325c208.6 67.4 431.3 60.8 637.9-5.3c12.8-4.1 25.4-8.4 38.1-12.9V0H288.1c56 21.3 108.7 50.6 159.7 82C450.2 83.4 452.5 84.9 454.9 86.3z'/%3E%3Cpath fill='%231662ff' d='M1600 0H498c118.1 85.8 243.5 164.5 386.8 216.2c191.8 69.2 400 74.7 595 21.1c40.8-11.2 81.1-25.2 120.3-41.7V0z'/%3E%3Cpath fill='%231573ff' d='M1397.5 154.8c47.2-10.6 93.6-25.3 138.6-43.8c21.7-8.9 43-18.8 63.9-29.5V0H643.4c62.9 41.7 129.7 78.2 202.1 107.4C1020.4 178.1 1214.2 196.1 1397.5 154.8z'/%3E%3Cpath fill='%231584FF' d='M1315.3 72.4c75.3-12.6 148.9-37.1 216.8-72.4h-723C966.8 71 1144.7 101 1315.3 72.4z'/%3E%3C/g%3E%3C/svg%3E")`;

const SatisfactionSurveyPage = () => {
  const [showSuccess, setShowSuccess] = useState(false);

  const ref = useRef(null);
  const [isFullscreen, { enterFullscreen, exitFullscreen, toggleFullscreen }] =
    useFullscreen(ref);

  const onSendSatisfaction = async () => {
    setShowSuccess(true);
    await sleep(12000);
    setShowSuccess(false);
  };

  const location = useLocation();

  useEffect(() => {
    console.log(location.pathname);
    /*   const handleBeforeUnload = (e: any) => {
      e.preventDefault(); // Evita que el usuario salga de la página
      e.returnValue = ""; // Chrome requiere un valor de retorno vacío
    };

    const handlePopstate = () => {
      navigate("/"); // Evita que el usuario pueda retroceder
    };

    window.addEventListener("beforeunload", handleBeforeUnload);
    window.addEventListener("popstate", handlePopstate);

    return () => {
      window.removeEventListener("beforeunload", handleBeforeUnload);
      window.removeEventListener("popstate", handlePopstate);
    }; */
  }, [location.pathname]);

  // biome-ignore lint/correctness/useExhaustiveDependencies: <explanation>
  useEffect(() => {
    enterFullscreen();
  }, []);

  return (
    <div ref={ref}>
      <ContentLayout
        navbar={false}
        classNameContainer={"bg-red-400 h-full h-svh max-w-none p-0"}
        className="bg-transparent border-none grid place-content-center h-full  mt-0 p-0 "
        style={{
          backgroundColor: "#0006FF",
          backgroundImage: awesomeBg,
          backgroundAttachment: "fixed",
          backgroundSize: "cover",
        }}
      >
        {!showSuccess ? (
          <>
            <button
              className="absolute top-5 right-5 text-white text-xl"
              type="button"
              onClick={() => toggleFullscreen()}
            >
              {isFullscreen ? (
                <ExitFullScreenIcon className="size-6" />
              ) : (
                <EnterFullScreenIcon className="size-6" />
              )}
            </button>

            <header className="text-center text-6xl font-bold text-white mb-20">
              ¡Califica tu experiencia!
            </header>
            <LevelsList onSendSatisfaction={onSendSatisfaction} />
          </>
        ) : (
          <>
            <SuccessAnimation className="mx-auto" />
            <header className="text-center text-6xl font-bold text-white mb-10">
              ¡Gracias por tu opinión!
            </header>
            <p className="text-center text-white text-lg">
              Tu opinión es muy importante para nosotros y nos ayuda a mejorar
              constantemente nuestros servicios.
            </p>
          </>
        )}
      </ContentLayout>
    </div>
  );
};
export default SatisfactionSurveyPage;
