import { z } from "zod";

export const policyStatusSchema = z.object({
  name: z.string().min(2, "Indique o seu nome."),
  email: z.string().email("Indique um e-mail valido."),
  phone: z.string().min(7, "Indique um telefone valido."),
  documentNumber: z.string().min(4, "Indique o numero do documento."),
  policyNumber: z.string().min(3, "Indique o número da apólice."),
  notes: z.string().optional(),
});

export type PolicyStatusRequest = z.infer<typeof policyStatusSchema>;

export interface PolicyStatusResponse {
  status: "validated";
  message: string;
}

export interface PolicyStatusService {
  request(data: PolicyStatusRequest): Promise<PolicyStatusResponse>;
}

export const pendingPolicyStatusService: PolicyStatusService = {
  async request() {
    // TODO: Integrar com API oficial ENSA para consulta/submissão de estado da apólice.
    return {
      status: "validated",
      message:
        "Pedido validado localmente. A consulta oficial depende de integração com sistemas ENSA.",
    };
  },
};
