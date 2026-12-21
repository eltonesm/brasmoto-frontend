import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";

import { wakanderService } from "../services/wakander.service";
import type { JornadaWakander } from "../types/wakander.types";

export function ClienteEditarPage() {
  const navigate = useNavigate();
  const { id } = useParams();

  const [nome, setNome] = useState("");
  const [cpf, setCpf] = useState("");
  const [dataNascimento, setDataNascimento] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [email, setEmail] = useState("");
  const [idMemberKit, setIdMemberKit] = useState("");
  const [jornadaAtual, setJornadaAtual] = useState<JornadaWakander | "">("");

  const [carregando, setCarregando] = useState(true);
  const [salvando, setSalvando] = useState(false);
  const [erro, setErro] = useState("");

  useEffect(() => {
    if (!id) {
      setErro("Identificador do Wakander não informado.");
      setCarregando(false);
      return;
    }

    async function carregarWakander() {
      try {
        const wakander = await wakanderService.buscarPorId(id!);

        setNome(wakander.nome);
        setCpf(wakander.cpf);
        setDataNascimento(wakander.dataNascimento.slice(0, 10));
        setWhatsapp(wakander.contato.whatsapp);
        setEmail(wakander.contato.email);
        setIdMemberKit(wakander.idMemberKit ?? "");
        setJornadaAtual(wakander.jornadaAtual ?? "");
      } catch (error) {
        console.error("Erro ao buscar Wakander:", error);
        setErro("Não foi possível carregar os dados do Wakander.");
      } finally {
        setCarregando(false);
      }
    }

    void carregarWakander();
  }, [id]);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!id) return;

    setErro("");

    try {
      setSalvando(true);

      await wakanderService.atualizarParcialmente(id, {
        nome: nome.trim(),
        cpf: cpf.replace(/\D/g, ""),
        dataNascimento,
        whatsapp: whatsapp.replace(/\D/g, ""),
        email: email.trim(),
        idMemberKit: idMemberKit.trim() || null,
        ...(jornadaAtual ? { jornadaAtual } : {}),
      });

      alert("Wakander atualizado com sucesso!");
      navigate("/cadastro/clientes");
    } catch (error) {
      console.error("Erro ao atualizar Wakander:", error);
      setErro(
        "Não foi possível atualizar. Verifique os dados e tente novamente.",
      );
    } finally {
      setSalvando(false);
    }
  }

  if (carregando) {
    return <p className="text-sm text-muted-foreground">Carregando dados...</p>;
  }

  if (erro && !nome) {
    return (
      <div className="space-y-4">
        <p className="text-sm text-destructive">{erro}</p>
        <button
          onClick={() => navigate("/cadastro/clientes")}
          className="rounded-md border px-4 py-2 text-sm hover:bg-muted"
        >
          Voltar
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-2xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Editar Wakander</h1>
        <p className="text-sm text-muted-foreground">
          Atualize os dados do Wakander.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="space-y-2">
          <label htmlFor="nome" className="text-sm font-medium">
            Nome completo *
          </label>
          <input
            id="nome"
            value={nome}
            onChange={(event) => setNome(event.target.value)}
            required
            maxLength={255}
            className="h-10 w-full rounded-md border bg-background px-3 text-sm"
          />
        </div>

        <div className="space-y-2">
          <label htmlFor="cpf" className="text-sm font-medium">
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
            className="h-10 w-full rounded-md border bg-background px-3 text-sm"
          />
        </div>

        <div className="space-y-2">
          <label htmlFor="dataNascimento" className="text-sm font-medium">
            Data de nascimento *
          </label>
          <input
            id="dataNascimento"
            type="date"
            value={dataNascimento}
            onChange={(event) => setDataNascimento(event.target.value)}
            required
            className="h-10 w-full rounded-md border bg-background px-3 text-sm"
          />
        </div>

        <div className="space-y-2">
          <label htmlFor="email" className="text-sm font-medium">
            E-mail *
          </label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
            maxLength={255}
            className="h-10 w-full rounded-md border bg-background px-3 text-sm"
          />
        </div>

        <div className="space-y-2">
          <label htmlFor="whatsapp" className="text-sm font-medium">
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
            className="h-10 w-full rounded-md border bg-background px-3 text-sm"
          />
        </div>

        <div className="space-y-2">
          <label htmlFor="idMemberKit" className="text-sm font-medium">
            ID MemberKit
          </label>
          <input
            id="idMemberKit"
            value={idMemberKit}
            onChange={(event) => setIdMemberKit(event.target.value)}
            maxLength={255}
            className="h-10 w-full rounded-md border bg-background px-3 text-sm"
          />
        </div>

        <div className="space-y-2">
          <label htmlFor="jornadaAtual" className="text-sm font-medium">
            Jornada atual
          </label>
          <select
            id="jornadaAtual"
            value={jornadaAtual}
            onChange={(event) =>
              setJornadaAtual(event.target.value as JornadaWakander | "")
            }
            className="h-10 w-full rounded-md border bg-background px-3 text-sm"
          >
            <option value="">Não selecionada</option>
            <option value="ONBOARD">Onboard</option>
            <option value="LOGOU_NO_MEMBERKIT">Logou no MemberKit</option>
            <option value="FINALIZOU_COMECE_AQUI">Finalizou Comece Aqui</option>
            <option value="JORNADA_CONHECIMENTO">Jornada Conhecimento</option>
            <option value="JORNADA_HABILIDADE">Jornada Habilidade</option>
            <option value="JORNADA_CONQUISTA">Jornada Conquista</option>
            <option value="VIBRANIUN">Vibraniun</option>
          </select>
        </div>

        {erro && (
          <p className="text-sm text-destructive" role="alert">
            {erro}
          </p>
        )}

        <div className="flex gap-3 pt-4">
          <button
            type="button"
            onClick={() => navigate("/cadastro/clientes")}
            disabled={salvando}
            className="rounded-md border px-4 py-2 text-sm hover:bg-muted disabled:opacity-50"
          >
            Cancelar
          </button>

          <button
            type="submit"
            disabled={salvando}
            className="rounded-md bg-primary px-4 py-2 text-sm text-primary-foreground disabled:opacity-50"
          >
            {salvando ? "Salvando..." : "Salvar alterações"}
          </button>
        </div>
      </form>
    </div>
  );
}
