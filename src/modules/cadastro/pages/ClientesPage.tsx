import { useCallback, useEffect, useState } from "react";
import { useNavigate } from "react-router";

import { wakanderService } from "../services/wakander.service";

import type {
  ListarWakandersParams,
  StatusCadastro,
  StatusFinanceiro,
  WakanderPaginaResponse,
} from "../types/wakander.types";

const TAMANHO_PAGINA = 15;

export function ClientesPage() {
  const navigate = useNavigate();

  const [resposta, setResposta] = useState<WakanderPaginaResponse | null>(null);

  const [pagina, setPagina] = useState(0);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");

  // Valores digitados nos filtros
  const [nome, setNome] = useState("");
  const [cpf, setCpf] = useState("");
  const [email, setEmail] = useState("");
  const [telefone, setTelefone] = useState("");
  const [statusCadastro, setStatusCadastro] = useState("");
  const [statusFinanceiro, setStatusFinanceiro] = useState("");

  // Filtros efetivamente enviados para a API
  const [filtrosAplicados, setFiltrosAplicados] =
    useState<ListarWakandersParams>({});

  const carregarWakanders = useCallback(async () => {
    try {
      setCarregando(true);
      setErro("");

      const resultado = await wakanderService.listar({
        page: pagina,
        size: TAMANHO_PAGINA,
        sort: "nome,asc",
        ...filtrosAplicados,
      });

      setResposta(resultado);
    } catch (error) {
      console.error("Erro ao carregar Wakanders:", error);
      setErro("Não foi possível carregar os cadastros.");
    } finally {
      setCarregando(false);
    }
  }, [pagina, filtrosAplicados]);

  useEffect(() => {
    void carregarWakanders();
  }, [carregarWakanders]);

  function handlePesquisar(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const filtros: ListarWakandersParams = {
      ...(nome.trim() ? { nome: nome.trim() } : {}),
      ...(cpf.trim() ? { cpf: cpf.replace(/\D/g, "") } : {}),
      ...(email.trim() ? { email: email.trim() } : {}),
      ...(telefone.trim() ? { telefone: telefone.replace(/\D/g, "") } : {}),
      ...(statusCadastro
        ? { statusCadastro: statusCadastro as StatusCadastro }
        : {}),
      ...(statusFinanceiro
        ? { statusFinanceiro: statusFinanceiro as StatusFinanceiro }
        : {}),
    };

    setPagina(0);
    setFiltrosAplicados(filtros);
  }

  function limparFiltros() {
    setNome("");
    setCpf("");
    setEmail("");
    setTelefone("");
    setStatusCadastro("");
    setStatusFinanceiro("");

    setPagina(0);
    setFiltrosAplicados({});
  }

  async function excluirWakander(id: string) {
    const confirmar = window.confirm("Deseja realmente excluir este Wakander?");

    if (!confirmar) return;

    try {
      await wakanderService.excluir(id);

      // Atualiza a listagem depois da exclusão
      if (resposta && resposta.numberOfElements === 1 && pagina > 0) {
        setPagina((atual) => atual - 1);
      } else {
        await carregarWakanders();
      }
    } catch (error) {
      console.error("Erro ao excluir Wakander:", error);
      setErro("Não foi possível excluir o cadastro.");
    }
  }

  const wakanders = resposta?.content ?? [];
  const totalPaginas = resposta?.totalPages ?? 0;
  const totalRegistros = resposta?.totalElements ?? 0;

  return (
    <div className="space-y-6">
      {/* CABEÇALHO */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold">Wakanders</h1>
          <p className="text-sm text-muted-foreground">
            Gerencie os Wakanders cadastrados no sistema.
          </p>
        </div>

        <button
          onClick={() => navigate("/cadastro/clientes/novo")}
          className="rounded-md bg-primary px-4 py-2 text-sm text-primary-foreground hover:opacity-90"
        >
          Novo Wakander
        </button>
      </div>

      {/* FILTROS */}
      <form
        onSubmit={handlePesquisar}
        className="space-y-4 rounded-lg border p-4"
      >
        <div>
          <h2 className="font-semibold">Pesquisar Wakanders</h2>
          <p className="text-sm text-muted-foreground">
            Informe os filtros para consultar os registros.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <div className="space-y-2">
            <label htmlFor="filtroNome" className="text-sm font-medium">
              Nome
            </label>
            <input
              id="filtroNome"
              value={nome}
              onChange={(event) => setNome(event.target.value)}
              placeholder="Pesquisar por nome"
              className="h-10 w-full rounded-md border bg-background px-3 text-sm"
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="filtroCpf" className="text-sm font-medium">
              CPF
            </label>
            <input
              id="filtroCpf"
              value={cpf}
              onChange={(event) => setCpf(event.target.value)}
              placeholder="CPF"
              className="h-10 w-full rounded-md border bg-background px-3 text-sm"
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="filtroEmail" className="text-sm font-medium">
              E-mail
            </label>
            <input
              id="filtroEmail"
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="E-mail"
              className="h-10 w-full rounded-md border bg-background px-3 text-sm"
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="filtroTelefone" className="text-sm font-medium">
              WhatsApp
            </label>
            <input
              id="filtroTelefone"
              value={telefone}
              onChange={(event) => setTelefone(event.target.value)}
              placeholder="Telefone"
              className="h-10 w-full rounded-md border bg-background px-3 text-sm"
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="filtroCadastro" className="text-sm font-medium">
              Status do cadastro
            </label>
            <select
              id="filtroCadastro"
              value={statusCadastro}
              onChange={(event) => setStatusCadastro(event.target.value)}
              className="h-10 w-full rounded-md border bg-background px-3 text-sm"
            >
              <option value="">Todos</option>
              <option value="COMPLETO">Completo</option>
              <option value="INCOMPLETO">Incompleto</option>
            </select>
          </div>

          <div className="space-y-2">
            <label htmlFor="filtroFinanceiro" className="text-sm font-medium">
              Status financeiro
            </label>
            <select
              id="filtroFinanceiro"
              value={statusFinanceiro}
              onChange={(event) => setStatusFinanceiro(event.target.value)}
              className="h-10 w-full rounded-md border bg-background px-3 text-sm"
            >
              <option value="">Todos</option>
              <option value="REGULAR">Regular</option>
              <option value="CANCELAMENTO_SOLICITADO">
                Cancelamento solicitado
              </option>
              <option value="CANCELADO">Cancelado</option>
            </select>
          </div>
        </div>

        <div className="flex flex-wrap gap-3">
          <button
            type="submit"
            disabled={carregando}
            className="rounded-md bg-primary px-4 py-2 text-sm text-primary-foreground hover:opacity-90 disabled:opacity-50"
          >
            Pesquisar
          </button>

          <button
            type="button"
            onClick={limparFiltros}
            disabled={carregando}
            className="rounded-md border px-4 py-2 text-sm hover:bg-muted disabled:opacity-50"
          >
            Limpar filtros
          </button>
        </div>
      </form>

      {/* ERRO */}
      {erro && (
        <div className="space-y-3 rounded-md border border-destructive/30 p-4">
          <p className="text-sm text-destructive">{erro}</p>

          <button
            onClick={() => void carregarWakanders()}
            className="rounded-md border px-4 py-2 text-sm hover:bg-muted"
          >
            Tentar novamente
          </button>
        </div>
      )}

      {/* TABELA */}
      {!erro && (
        <>
          <div className="overflow-x-auto rounded-lg border">
            <table className="w-full text-sm">
              <thead className="bg-muted">
                <tr>
                  <th className="p-4 text-left font-medium">Nome</th>
                  <th className="p-4 text-left font-medium">CPF</th>
                  <th className="p-4 text-left font-medium">E-mail</th>
                  <th className="p-4 text-left font-medium">WhatsApp</th>
                  <th className="p-4 text-left font-medium">Cadastro</th>
                  <th className="p-4 text-left font-medium">Financeiro</th>
                  <th className="p-4 text-left font-medium">Ações</th>
                </tr>
              </thead>

              <tbody>
                {carregando ? (
                  <tr>
                    <td colSpan={7} className="p-8 text-center">
                      Carregando cadastros...
                    </td>
                  </tr>
                ) : wakanders.length > 0 ? (
                  wakanders.map((wakander) => (
                    <tr key={wakander.idWakander} className="border-t">
                      <td className="p-4 font-medium">{wakander.nome}</td>
                      <td className="p-4">{wakander.cpf}</td>
                      <td className="p-4">{wakander.email}</td>
                      <td className="p-4">{wakander.telefone}</td>
                      <td className="p-4">{wakander.statusCadastro}</td>
                      <td className="p-4">{wakander.statusFinanceiro}</td>

                      <td className="whitespace-nowrap p-4">
                        <button
                          onClick={() =>
                            navigate(
                              `/cadastro/clientes/${wakander.idWakander}/editar`,
                            )
                          }
                          className="mr-3 text-sm text-primary hover:underline"
                        >
                          Editar
                        </button>

                        <button
                          onClick={() =>
                            void excluirWakander(wakander.idWakander)
                          }
                          className="text-sm text-destructive hover:underline"
                        >
                          Excluir
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td
                      colSpan={7}
                      className="p-8 text-center text-muted-foreground"
                    >
                      Nenhum Wakander encontrado.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* PAGINAÇÃO */}
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <p className="text-sm text-muted-foreground">
              Total de registros: {totalRegistros}
              {" · "}
              Página {totalPaginas === 0 ? 0 : pagina + 1} de {totalPaginas}
            </p>

            <div className="flex gap-2">
              <button
                onClick={() => setPagina((atual) => Math.max(0, atual - 1))}
                disabled={pagina === 0 || carregando}
                className="rounded-md border px-4 py-2 text-sm hover:bg-muted disabled:cursor-not-allowed disabled:opacity-40"
              >
                Anterior
              </button>

              <button
                onClick={() =>
                  setPagina((atual) => Math.min(totalPaginas - 1, atual + 1))
                }
                disabled={
                  carregando || totalPaginas === 0 || pagina >= totalPaginas - 1
                }
                className="rounded-md border px-4 py-2 text-sm hover:bg-muted disabled:cursor-not-allowed disabled:opacity-40"
              >
                Próxima
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
