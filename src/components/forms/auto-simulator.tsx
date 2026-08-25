"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";

const steps = ["Tipo de seguro", "Dados do veículo", "Dados pessoais", "Cobertura", "Resultado"];

export function AutoSimulator() {
  const [step, setStep] = useState(0);

  return (
    <div className="rounded-md border border-border bg-white p-5 md:p-6">
      <div className="flex flex-wrap gap-2">
        {steps.map((label, index) => (
          <button
            className={`min-h-10 rounded-sm px-3 text-sm font-semibold ${
              index === step ? "bg-brand text-white" : "bg-surface-strong text-muted"
            }`}
            key={label}
            onClick={() => setStep(index)}
            type="button"
          >
            {index + 1}. {label}
          </button>
        ))}
      </div>
      <div className="mt-6 rounded-md bg-surface-strong p-5">
        {step === 0 ? <Step title="Seguro Automóvel" text="Escolha entre modalidade obrigatória ou facultativa quando a API oficial estiver integrada." /> : null}
        {step === 1 ? <Step title="Dados do veículo" text="Campos previstos: matrícula, marca, modelo, ano, uso e valor seguro quando aplicável." /> : null}
        {step === 2 ? <Step title="Dados pessoais" text="Campos previstos: nome, contacto, documento, NIF e província de atendimento." /> : null}
        {step === 3 ? <Step title="Cobertura" text="Comparação visual de coberturas, limites e documentos oficiais da ENSA." /> : null}
        {step === 4 ? (
          <div>
            <h3 className="text-xl font-bold text-ink">Resultado</h3>
            <p className="mt-3 text-sm leading-6 text-muted">
              Sem cálculo oficial nesta fase. Nenhum prémio é apresentado até existir API validada pela ENSA.
            </p>
          </div>
        ) : null}
      </div>
      <div className="mt-5 flex justify-between gap-3">
        <Button disabled={step === 0} onClick={() => setStep((value) => Math.max(0, value - 1))} type="button" variant="outline">
          Anterior
        </Button>
        <Button disabled={step === steps.length - 1} onClick={() => setStep((value) => Math.min(steps.length - 1, value + 1))} type="button">
          Seguinte
          <Icon className="h-4 w-4" name="arrow-right" />
        </Button>
      </div>
    </div>
  );
}

function Step({ title, text }: { title: string; text: string }) {
  return (
    <div>
      <h3 className="text-xl font-bold text-ink">{title}</h3>
      <p className="mt-3 text-sm leading-6 text-muted">{text}</p>
    </div>
  );
}
