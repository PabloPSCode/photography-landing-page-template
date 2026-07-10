'use client';

import clsx from "clsx";
import React from "react";
import CountUp from "react-countup";

interface CountUpMetricProps {
  /** Valor bruto da métrica, ex: "500+", "98%", "★ 5.0", "8 anos" */
  value: string;
  /** Elemento HTML a ser utilizado */
  element?: "h1" | "h2" | "h3";
  /** Peso da fonte */
  weight?: "thin" | "light" | "regular" | "medium" | "semibold" | "bold";
  /** Classes CSS adicionais */
  className?: string;
  /** Duração da animação em segundos */
  duration?: number;
}

type ParsedMetric = {
  prefix: string;
  suffix: string;
  end: number;
  decimals: number;
  decimalSep: string;
};

/**
 * Separa o valor bruto em prefixo textual, número animável e sufixo textual.
 * Ex: "★ 5.0" -> { prefix: "★ ", end: 5, decimals: 1 }
 */
function parseMetric(value: string): ParsedMetric | null {
  const match = value.match(/^([\s\S]*?)(\d+(?:[.,]\d+)?)([\s\S]*)$/);

  if (!match) {
    return null;
  }

  const [, prefix, rawNumber, suffix] = match;
  const decimalSep = rawNumber.includes(",") ? "," : ".";
  const decimalPart = rawNumber.split(/[.,]/)[1];

  return {
    prefix,
    suffix,
    end: parseFloat(rawNumber.replace(",", ".")),
    decimals: decimalPart ? decimalPart.length : 0,
    decimalSep,
  };
}

/**
 * Exibe uma métrica numérica com animação de contagem (react-countup),
 * disparada quando o elemento entra na viewport. Preserva prefixos e
 * sufixos textuais (ex: "+", "%", "★", "anos").
 */
export default function CountUpMetric({
  value,
  element = "h3",
  weight = "regular",
  className,
  duration = 2,
}: CountUpMetricProps) {
  const parsed = parseMetric(value);
  const classes = clsx(
    `text-xl sm:text-2xl md:text-3xl text-foreground font-${weight}`,
    className
  );

  if (!parsed) {
    return React.createElement(element, { className: classes }, value);
  }

  return React.createElement(
    element,
    { className: classes },
    <CountUp
      end={parsed.end}
      prefix={parsed.prefix}
      suffix={parsed.suffix}
      decimals={parsed.decimals}
      decimal={parsed.decimalSep}
      duration={duration}
      enableScrollSpy
      scrollSpyOnce
    />
  );
}
