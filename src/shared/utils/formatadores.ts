const formatadorNumero = new Intl.NumberFormat("pt-BR");
const formatadorMesLongo = new Intl.DateTimeFormat("pt-BR", { month: "long", timeZone: "UTC" });
const formatadorMesCurto = new Intl.DateTimeFormat("pt-BR", { month: "short", timeZone: "UTC" });

const padraoData = /^(\d{4})-(\d{2})-(\d{2})/;
const padraoDataHora = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})/;
const padraoDuracao = /^PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+(?:\.\d+)?)S)?$/;

function capitalizar(texto: string): string {
  return texto.charAt(0).toUpperCase() + texto.slice(1);
}

export function formatarNumero(valor: number): string {
  return formatadorNumero.format(valor);
}

export function nomeDoMes(mes: number, formato: "longo" | "curto" = "longo"): string {
  const data = new Date(Date.UTC(2000, mes - 1, 1));
  const formatador = formato === "longo" ? formatadorMesLongo : formatadorMesCurto;
  return capitalizar(formatador.format(data).replace(".", ""));
}

export function formatarData(data: string | null | undefined): string {
  const partes = data ? padraoData.exec(data) : null;
  if (!partes) {
    return "—";
  }
  const [, ano, mes, dia] = partes;
  return `${dia}/${mes}/${ano}`;
}

export function formatarDataHora(dataHora: string | null | undefined): string {
  const partes = dataHora ? padraoDataHora.exec(dataHora) : null;
  if (!partes) {
    return "—";
  }
  const [, ano, mes, dia, hora, minuto] = partes;
  return `${dia}/${mes}/${ano} ${hora}:${minuto}`;
}

export function formatarDuracao(duracao: string): string {
  const partes = padraoDuracao.exec(duracao);
  if (!partes) {
    return duracao;
  }
  const [, horas, minutos, segundos] = partes;
  const trechos = [
    horas && `${Number(horas)} h`,
    minutos && `${Number(minutos)} min`,
    segundos && `${Number(segundos)} s`,
  ].filter(Boolean);
  return trechos.length > 0 ? trechos.join(" ") : "0 min";
}
