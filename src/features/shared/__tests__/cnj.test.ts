import { describe, expect, it } from "vitest";
import { formatCnjNumber, stripCnjDigits, validateCnjNumber } from "@/features/shared/cnj";

describe("Utilitários CNJ (módulo 97-10)", () => {
  it("remove caracteres não numéricos com stripCnjDigits", () => {
    expect(stripCnjDigits("0000001-68.2026.8.26.0100")).toBe("00000016820268260100");
    expect(stripCnjDigits("  5001234-89.2026.4.03.6100  ")).toBe("50012348920264036100");
    expect(stripCnjDigits("sem-digitos")).toBe("");
  });

  it("formata corretamente 20 dígitos para a máscara oficial", () => {
    expect(formatCnjNumber("00000016820268260100")).toBe("0000001-68.2026.8.26.0100");
    expect(formatCnjNumber("0000001-68.2026.8.26.0100")).toBe("0000001-68.2026.8.26.0100");
  });

  it("retorna apenas dígitos quando o tamanho é diferente de 20", () => {
    expect(formatCnjNumber("12345-67")).toBe("1234567");
    expect(formatCnjNumber("")).toBe("");
  });

  it("valida número CNJ válido com máscara", () => {
    expect(validateCnjNumber("0000001-68.2026.8.26.0100")).toBe(true);
    expect(validateCnjNumber("  0000001-68.2026.8.26.0100  ")).toBe(true);
  });

  it("valida número CNJ válido sem máscara", () => {
    expect(validateCnjNumber("00000016820268260100")).toBe(true);
  });

  it("rejeita número com dígito verificador inválido", () => {
    expect(validateCnjNumber("0000001-67.2026.8.26.0100")).toBe(false);
    expect(validateCnjNumber("00000010020268260100")).toBe(false);
    expect(validateCnjNumber("0000000-01.0000.0.00.0000")).toBe(false);
    expect(validateCnjNumber("0000000-98.0000.0.00.0000")).toBe(true);
  });

  it("rejeita número com tamanho inválido", () => {
    expect(validateCnjNumber("0000001-68.2026.8.26.010")).toBe(false);
    expect(validateCnjNumber("0000001-68.2026.8.26.01000")).toBe(false);
    expect(validateCnjNumber("")).toBe(false);
  });

  it("rejeita número com caracteres inválidos ou pontuação incorreta", () => {
    expect(validateCnjNumber("0000001-68.2026.8.26.010A")).toBe(false);
    expect(validateCnjNumber("0000001-68.2026.8.26.0100-extra")).toBe(false);
    expect(validateCnjNumber("0000001.68.2026.8.26.0100")).toBe(false);
  });
});
