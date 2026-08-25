"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { TextAreaField, TextField } from "@/components/forms/form-field";
import { contactSchema, pendingContactService, type ContactRequest } from "@/services/contact-service";

export function ContactForm() {
  const [message, setMessage] = useState<string | null>(null);
  const {
    formState: { errors, isSubmitting },
    handleSubmit,
    register,
  } = useForm<ContactRequest>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      subject: "",
      message: "",
    },
  });

  async function onSubmit(data: ContactRequest) {
    const result = await pendingContactService.send(data);
    setMessage(result.message);
  }

  return (
    <form className="grid gap-4 rounded-md border border-border bg-white p-5 md:p-6" onSubmit={handleSubmit(onSubmit)}>
      <div className="grid gap-4 sm:grid-cols-2">
        <TextField error={errors.name?.message} id="name" label="Nome" placeholder="O seu nome" {...register("name")} />
        <TextField error={errors.email?.message} id="email" label="E-mail" placeholder="email@exemplo.ao" type="email" {...register("email")} />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <TextField error={errors.phone?.message} id="phone" label="Telefone" placeholder="+244" {...register("phone")} />
        <TextField error={errors.subject?.message} id="subject" label="Assunto" placeholder="Como podemos ajudar?" {...register("subject")} />
      </div>
      <TextAreaField error={errors.message?.message} id="message" label="Mensagem" placeholder="Escreva a sua mensagem" {...register("message")} />
      {message ? <p className="rounded-sm bg-brand-gold/20 p-3 text-sm leading-6 text-ink">{message}</p> : null}
      <Button className="justify-self-start" disabled={isSubmitting} type="submit">
        {isSubmitting ? "A validar..." : "Validar pedido"}
        <Icon className="h-4 w-4" name="arrow-right" />
      </Button>
    </form>
  );
}
