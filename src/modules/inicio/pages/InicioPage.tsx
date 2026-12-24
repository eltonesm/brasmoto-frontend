import paginaEmConstrucao from "@/assets/brand/brasmoto-pagina-em-construcao.png";

export function InicioPage() {
  return (
    <div className="flex min-w-0 flex-col">
      <img
        src={paginaEmConstrucao}
        alt="Página em construção: estamos preparando uma nova experiência para você."
        width={1672}
        height={941}
        className="h-auto w-full rounded-xl object-contain shadow-sm"
      />
    </div>
  );
}
