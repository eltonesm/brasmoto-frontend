import { useState } from "react";
import { useNavigate } from "react-router";
import axios from "axios";

import { wakanderService } from "../services/wakander.service";
import type {
  CriarWakanderRequest,
  JornadaWakander,
} from "../types/wakander.types";

type ErroApi = {
  status?: number;
  message?: string;
  description?: string;
  errors?: {
    campo: string;
    mensagens: string[];
  }[];
};

export function ClienteFormPage() {
  const navigate = useNavigate();

  // Dados pessoais
  const [nome, setNome] = useState("");
  const [cpf, setCpf] = useState("");
  const [dataNascimento, setDataNascimento] = useState("");

  // Contato e acesso
  const [email, setEmail] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [idMemberKit, setIdMemberKit] = useState("");
  const [jornadaAtual, setJornadaAtual] = useState<JornadaWakander | "">("");

  // Fiador
  const [possuiFiador, setPossuiFiador] = useState(false);
  const [fiadorNome, setFiadorNome] = useState("");
  const [fiadorCpf, setFiadorCpf] = useState("");
  const [fiadorTelefone, setFiadorTelefone] = useState("");
  const [fiadorIdAsaas, setFiadorIdAsaas] = useState("");
  const [fiadorIdAssinatura, setFiadorIdAssinatura] = useState("");

  // Controle da tela
  const [carregando, setCarregando] = useState(false);
  const [erro, setErro] = useState("");

  const inputClass =
    "h-10 w-full rounded-md border bg-background px-3 text-sm outline-none focus:ring-2 focus:ring-ring";

  const labelClass = "text-sm font-medium";

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErro("");

    const dados: CriarWakanderRequest = {
      nome: nome.trim(),
      cpf: cpf.replace(/\D/g, ""),
      dataNascimento,
      whatsapp: whatsapp.replace(/\D/g, ""),
      email: email.trim(),
      ...(idMemberKit.trim() ? { idMemberKit: idMemberKit.trim() } : {}),
      ...(jornadaAtual ? { jornadaAtual } : {}),
      ...(possuiFiador
        ? {
            fiador: {
              nome: fiadorNome.trim(),
              cpf: fiadorCpf.replace(/\D/g, ""),
              telefone: fiadorTelefone.replace(/\D/g, ""),
              idAsaas: fiadorIdAsaas.trim() || null,
              idAssinatura: fiadorIdAssinatura.trim() || null,
            },
          }
        : {}),
    };

    try {
      setCarregando(true);

      console.log("Dados enviados para o backend:", dados);

      await wakanderService.cadastrar(dados);

      alert("Wakander cadastrado com sucesso!");
      navigate("/cadastro/clientes");
    } catch (error) {
      console.error("Erro ao cadastrar Wakander:", error);

      if (axios.isAxiosError<ErroApi>(error)) {
        const resposta = error.response?.data;

        const errosValidacao = resposta?.errors
          ?.map((item) => `${item.campo}: ${item.mensagens.join(", ")}`)
          .join("\n");

        setErro(
          errosValidacao ||
            resposta?.description ||
            resposta?.message ||
            `Erro HTTP ${error.response?.status ?? "desconhecido"}`,
        );
      } else {
        setErro("Ocorreu um erro inesperado ao cadastrar.");
      }
    } finally {
      setCarregando(false);
    }
  }

  return (
    <div className="max-w-3xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Novo Wakander</h1>
        <p className="text-sm text-muted-foreground">
          Preencha os dados para cadastrar um Wakander.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* DADOS PESSOAIS */}
        <section className="space-y-4 rounded-lg border p-5">
          <div>
            <h2 className="font-semibold">1. Dados pessoais</h2>
            <p className="text-sm text-muted-foreground">
              Informações de identificação do Wakander.
            </p>
          </div>

          <div className="space-y-2">
            <label htmlFor="nome" className={labelClass}>
              Nome completo *
            </label>
            <input
              id="nome"
              value={nome}
              onChange={(event) => setNome(event.target.value)}
              required
              maxLength={255}
              className={inputClass}
              placeholder="Nome completo"
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <label htmlFor="cpf" className={labelClass}>
                CPF *
              </label>
              <input
                id="cpf"
                value={cpf}
                onChange={(event) =>
                  setCpf(event.target.value.replace(/\D/g, "").slice(0, 11))
                }
                required
                inputMode="numeric"
                maxLength={11}
                className={inputClass}
                placeholder="Somente números"
              />
            </div>

            <div className="space-y-2">
              <label htmlFor="dataNascimento" className={labelClass}>
                Data de nascimento *
              </label>
              <input
                id="dataNascimento"
                type="date"
                value={dataNascimento}
                onChange={(event) => setDataNascimento(event.target.value)}
                required
                className={inputClass}
              />
            </div>
          </div>
        </section>

        {/* CONTATO E ACESSO */}
        <section className="space-y-4 rounded-lg border p-5">
          <div>
            <h2 className="font-semibold">2. Contato e acesso</h2>
            <p className="text-sm text-muted-foreground">
              Dados de comunicação e integração com MemberKit.
            </p>
          </div>

          <div className="space-y-2">
            <label htmlFor="email" className={labelClass}>
              E-mail *
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
              maxLength={255}
              className={inputClass}
              placeholder="wakander@email.com"
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="whatsapp" className={labelClass}>
              WhatsApp *
            </label>
            <input
              id="whatsapp"
              value={whatsapp}
              onChange={(event) =>
                setWhatsapp(event.target.value.replace(/\D/g, "").slice(0, 15))
              }
              required
              inputMode="numeric"
              maxLength={15}
              className={inputClass}
              placeholder="5573999999999"
            />
            <p className="text-xs text-muted-foreground">
              Informe DDI + DDD + número, somente dígitos.
            </p>
          </div>

          <div className="space-y-2">
            <label htmlFor="idMemberKit" className={labelClass}>
              ID MemberKit
            </label>
            <input
              id="idMemberKit"
              value={idMemberKit}
              onChange={(event) => setIdMemberKit(event.target.value)}
              maxLength={255}
              className={inputClass}
              placeholder="Opcional"
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="jornadaAtual" className={labelClass}>
              Jornada atual
            </label>
            <select
              id="jornadaAtual"
              value={jornadaAtual}
              onChange={(event) =>
                setJornadaAtual(event.target.value as JornadaWakander | "")
              }
              className={inputClass}
            >
              <option value="">Não selecionada</option>
              <option value="ONBOARD">Onboard</option>
              <option value="LOGOU_NO_MEMBERKIT">Logou no MemberKit</option>
              <option value="FINALIZOU_COMECE_AQUI">
                Finalizou Comece Aqui
              </option>
              <option value="JORNADA_CONHECIMENTO">Jornada Conhecimento</option>
              <option value="JORNADA_HABILIDADE">Jornada Habilidade</option>
              <option value="JORNADA_CONQUISTA">Jornada Conquista</option>
              <option value="VIBRANIUN">Vibraniun</option>
            </select>
          </div>
        </section>

        {/* FIADOR */}
        <section className="space-y-4 rounded-lg border p-5">
          <div>
            <h2 className="font-semibold">3. Dados do fiador</h2>
            <p className="text-sm text-muted-foreground">
              Informações opcionais do responsável financeiro.
            </p>
          </div>

          <label className="flex items-center gap-3 text-sm">
            <input
              type="checkbox"
              checked={possuiFiador}
              onChange={(event) => setPossuiFiador(event.target.checked)}
              className="size-4"
            />
            Cadastrar fiador para este Wakander
          </label>

          {possuiFiador && (
            <div className="space-y-4 border-t pt-4">
              <div className="space-y-2">
                <label htmlFor="fiadorNome" className={labelClass}>
                  Nome completo do fiador *
                </label>
                <input
                  id="fiadorNome"
                  value={fiadorNome}
                  onChange={(event) => setFiadorNome(event.target.value)}
                  required={possuiFiador}
                  maxLength={255}
                  className={inputClass}
                  placeholder="Nome do fiador"
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <label htmlFor="fiadorCpf" className={labelClass}>
                    CPF do fiador *
                  </label>
                  <input
                    id="fiadorCpf"
                    value={fiadorCpf}
                    onChange={(event) =>
                      setFiadorCpf(
                        event.target.value.replace(/\D/g, "").slice(0, 11),
                      )
                    }
                    required={possuiFiador}
                    inputMode="numeric"
                    maxLength={11}
                    className={inputClass}
                    placeholder="Somente números"
                  />
                </div>

                <div className="space-y-2">
                  <label htmlFor="fiadorTelefone" className={labelClass}>
                    Telefone do fiador *
                  </label>
                  <input
                    id="fiadorTelefone"
                    value={fiadorTelefone}
                    onChange={(event) =>
                      setFiadorTelefone(
                        event.target.value.replace(/\D/g, "").slice(0, 15),
                      )
                    }
                    required={possuiFiador}
                    inputMode="numeric"
                    maxLength={15}
                    className={inputClass}
                    placeholder="DDI + DDD + número"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label htmlFor="fiadorIdAsaas" className={labelClass}>
                  ID Asaas
                </label>
                <input
                  id="fiadorIdAsaas"
                  value={fiadorIdAsaas}
                  onChange={(event) => setFiadorIdAsaas(event.target.value)}
                  className={inputClass}
                  placeholder="Opcional"
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="fiadorIdAssinatura" className={labelClass}>
                  ID da assinatura
                </label>
                <input
                  id="fiadorIdAssinatura"
                  value={fiadorIdAssinatura}
                  onChange={(event) =>
                    setFiadorIdAssinatura(event.target.value)
                  }
                  className={inputClass}
                  placeholder="Opcional"
                />
              </div>
            </div>
          )}
        </section>

        {erro && (
          <div
            className="whitespace-pre-line rounded-md border border-destructive/30 bg-destructive/5 p-3 text-sm text-destructive"
            role="alert"
          >
            {erro}
          </div>
        )}

        <div className="flex gap-3 pt-2">
          <button
            type="button"
            onClick={() => navigate("/cadastro/clientes")}
            disabled={carregando}
            className="rounded-md border px-4 py-2 text-sm hover:bg-muted disabled:opacity-50"
          >
            Cancelar
          </button>

          <button
            type="submit"
            disabled={carregando}
            className="rounded-md bg-primary px-4 py-2 text-sm text-primary-foreground hover:bg-primary/90 disabled:opacity-50"
          >
            {carregando ? "Salvando..." : "Cadastrar Wakander"}
          </button>
        </div>
      </form>
    </div>
  );
}
