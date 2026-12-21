import { api } from "@/shared/services/api";

import type {
  AtualizarWakanderParcialmenteRequest,
  CriarWakanderRequest,
  ListarWakandersParams,
  SubstituirWakanderRequest,
  WakanderPaginaResponse,
  WakanderResponse,
} from "../types/wakander.types";

export const wakanderService = {
  listar: async (params?: ListarWakandersParams) => {
    const response = await api.get<WakanderPaginaResponse>("/wakander", {
      params,
    });

    return response.data;
  },

  buscarPorId: async (id: string) => {
    const response = await api.get<WakanderResponse>(`/wakander/${id}`);

    return response.data;
  },

  cadastrar: async (dados: CriarWakanderRequest) => {
    const response = await api.post<WakanderResponse>("/wakander", dados);

    return response.data;
  },

  substituir: async (id: string, dados: SubstituirWakanderRequest) => {
    const response = await api.put<WakanderResponse>(`/wakander/${id}`, dados);

    return response.data;
  },

  atualizarParcialmente: async (
    id: string,
    dados: AtualizarWakanderParcialmenteRequest,
  ) => {
    const response = await api.patch<WakanderResponse>(
      `/wakander/${id}`,
      dados,
    );

    return response.data;
  },

  excluir: async (id: string) => {
    await api.delete<void>(`/wakander/${id}`);
  },
};
