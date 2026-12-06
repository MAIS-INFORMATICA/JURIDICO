import { describe, expect, it } from "vitest";
import {
  cleanCep,
  extractCepFromText,
  formatCep,
  formatCnpj,
  formatCpf,
  validateBrDocument,
  validateCep,
  validateCnpj,
  validateCpf,
} from "@/features/shared/br-documents";

describe("Validação local CPF, CNPJ numérico/alfanumérico 2026 e CEP", () => {
  it("valida e formata CPF válido e rejeita dígitos inválidos ou repetidos", () => {
    expect(validateCpf("529.982.247-25")).toBe(true);
    expect(validateCpf("11144477735")).toBe(true);
    expect(formatCpf("52998224725")).toBe("529.982.247-25");

    expect(validateCpf("529.982.247-26")).toBe(false);
    expect(validateCpf("111.111.111-11")).toBe(false);
    expect(validateCpf("***.000.000-**")).toBe(false);
    expect(validateCpf("12345")).toBe(false);
  });

  it("valida e formata CNPJ numérico tradicional", () => {
    expect(validateCnpj("11.222.333/0001-81")).toBe(true);
    expect(validateCnpj("11444777000161")).toBe(true);
    expect(formatCnpj("11222333000181")).toBe("11.222.333/0001-81");

    expect(validateCnpj("11.222.333/0001-82")).toBe(false);
    expect(validateCnpj("00.000.000/0000-00")).toBe(false);
  });

  it("valida e formata CNPJ alfanumérico padrão Receita Federal 2026", () => {
    expect(validateCnpj("12.ABC.345/01DE-35")).toBe(true);
    expect(validateCnpj("12abc34501de35")).toBe(true);
    expect(validateCnpj("A1.B2C.3D4/0001-93")).toBe(true);
    expect(formatCnpj("12abc34501de35")).toBe("12.ABC.345/01DE-35");

    expect(validateCnpj("12.ABC.345/01DE-36")).toBe(false);
    expect(validateCnpj("12.ABC.345/01DE-AB")).toBe(false);
  });

  it("identifica tipo de documento em validateBrDocument", () => {
    const cpfResult = validateBrDocument("52998224725");
    expect(cpfResult.valid).toBe(true);
    expect(cpfResult.kind).toBe("cpf");

    const numericCnpj = validateBrDocument("11.222.333/0001-81");
    expect(numericCnpj.valid).toBe(true);
    expect(numericCnpj.kind).toBe("cnpj-numeric");

    const alphaCnpj = validateBrDocument("12.ABC.345/01DE-35");
    expect(alphaCnpj.valid).toBe(true);
    expect(alphaCnpj.kind).toBe("cnpj-alphanumeric");

    const maskedDemo = validateBrDocument("***.000.000-**");
    expect(maskedDemo.valid).toBe(false);
    expect(maskedDemo.kind).toBe("unknown");
  });

  it("limpa, valida, formata e extrai CEP de 8 dígitos", () => {
    expect(cleanCep("01310-200")).toBe("01310200");
    expect(formatCep("01310200")).toBe("01310-200");
    expect(extractCepFromText("Av. Paulista, 1500 · CEP 01310-200")).toBe("01310-200");

    expect(validateCep("01310-200").valid).toBe(true);
    expect(validateCep("77001090").valid).toBe(true);
    expect(validateCep("00000-000").valid).toBe(false);
    expect(validateCep("1234").valid).toBe(false);
    expect(validateCep("01310-20A").valid).toBe(false);
  });
});
