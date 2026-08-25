import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().min(2, "Indique o seu nome."),
  email: z.string().email("Indique um e-mail valido."),
  phone: z.string().min(7, "Indique um telefone valido."),
  subject: z.string().min(3, "Indique o assunto."),
  message: z.string().min(12, "Escreva uma mensagem com pelo menos 12 caracteres."),
});

export type ContactRequest = z.infer<typeof contactSchema>;

export interface ContactResponse {
  status: "validated";
  message: string;
}

export interface ContactService {
  send(data: ContactRequest): Promise<ContactResponse>;
}

export const pendingContactService: ContactService = {
  async send() {
    // TODO: Integrar com API oficial ENSA para submissao de contactos.
    return {
      status: "validated",
      message:
        "Dados validados localmente. A submissão real fica pendente de integração com a API oficial da ENSA.",
    };
  },
};
