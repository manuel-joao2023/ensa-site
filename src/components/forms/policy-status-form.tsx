"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { TextAreaField, TextField } from "@/components/forms/form-field";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import {
  pendingPolicyStatusService,
  policyStatusSchema,
  type PolicyStatusRequest,
} from "@/services/policy-service";

export function PolicyStatusForm() {
  const [message, setMessage] = useState<string | null>(null);
  const {
    formState: { errors, isSubmitting },
    handleSubmit,
    register,
    reset,
  } = useForm<PolicyStatusRequest>({
    resolver: zodResolver(policyStatusSchema),
  });

  async function onSubmit(data: PolicyStatusRequest) {
    const result = await pendingPolicyStatusService.request(data);
    setMessage(result.message);
  }

  return (
    <form className="grid gap-4 rounded-md border border-border bg-white p-5 md:p-6" onSubmit={handleSubmit(onSubmit)}>
      <div className="grid gap-4 sm:grid-cols-2">
        <TextField error={errors.name?.message} id="policy-name" label="Nome" placeholder="Preencha o seu nome" {...register("name")} />
        <TextField error={errors.email?.message} id="policy-email" label="E-mail" placeholder="Preencha o seu e-mail" type="email" {...register("email")} />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <TextField error={errors.phone?.message} id="policy-phone" label="Telefone" placeholder="Preencha o seu telefone" {...register("phone")} />
        <TextField
          error={errors.documentNumber?.message}
          id="policy-document"
          label="Número do Documento de Identificação"
          placeholder="BI, passaporte ou equivalente"
          {...register("documentNumber")}
        />
      </div>
      <TextField error={errors.policyNumber?.message} id="policy-number" label="Número da Apólice" placeholder="Preencha o número da sua apólice" {...register("policyNumber")} />
      <TextAreaField id="policy-notes" label="Observações" placeholder="Informação adicional" {...register("notes")} />
      {message ? <p className="rounded-sm bg-brand-gold/20 p-3 text-sm leading-6 text-ink">{message}</p> : null}
      <div className="flex flex-wrap gap-3">
        <Button disabled={isSubmitting} type="submit">
          {isSubmitting ? "A validar..." : "Validar pedido"}
          <Icon className="h-4 w-4" name="arrow-right" />
        </Button>
        <Button onClick={() => reset()} type="button" variant="outline">
          Limpar
        </Button>
      </div>
    </form>
  );
}
