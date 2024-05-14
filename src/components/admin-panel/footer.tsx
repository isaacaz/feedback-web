import { Link } from "react-router-dom";

export function Footer() {
  return (
    <div className="supports-backdrop-blur:bg-background/60 z-20 w-full shadow bg-background/95 backdrop-blur">
      <div className="mx-4 md:mx-8 flex h-14 items-center">
        <p className="text-xs md:text-sm leading-loose text-muted-foreground text-left">
          Sistema de Evaluación de la Calidad de Atención al Cliente SECAC v1.0
          © {new Date().getFullYear()} . Todos los derechos reservados.
          Desarrollado por{" "}
          <Link
            to="mailto:danteariastarifa@gmail.com"
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium underline underline-offset-4"
          >
            Dante Emanuel Arias Tarifa
          </Link>
          .
        </p>
      </div>
    </div>
  );
}
