export interface VehicleSimulationDraft {
  insuranceType: "automovel";
  vehicle?: {
    plate?: string;
    brand?: string;
    model?: string;
    year?: string;
  };
  customer?: {
    name?: string;
    phone?: string;
    email?: string;
  };
  coverage?: "obrigatoria" | "facultativa";
}

export interface SimulationService {
  prepare(draft: VehicleSimulationDraft): Promise<{ status: "pending-integration"; message: string }>;
}

export const pendingSimulationService: SimulationService = {
  async prepare() {
    // TODO: Integrar com API oficial ENSA para calculo real de premio.
    return {
      status: "pending-integration",
      message: "Sem calculo oficial enquanto nao existir API ENSA validada.",
    };
  },
};
