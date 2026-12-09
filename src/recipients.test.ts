import { describe, it, expect } from "vitest";
import { isSupportOnlyInCc } from "./services/recipients.js";

const SUPPORT = "bpm.suporte@grupoboavida.co.ao";

describe("isSupportOnlyInCc", () => {
  it("ignora e-mail onde o suporte está apenas em Cc", () => {
    const envelope = {
      to: [{ address: "adelina.antonio@grupoboavida.co.ao" }],
      cc: [
        { address: "paulo.alexandre@grupoboavida.co.ao" },
        { address: "placida.luciana@grupoboavida.co.ao" },
        { address: "BPM.Suporte@grupoboavida.co.ao" },
      ],
    };
    expect(isSupportOnlyInCc(envelope, SUPPORT)).toBe(true);
  });

  it("cria ticket quando o suporte está em Para, mesmo com outros em Cc", () => {
    const envelope = {
      to: [{ address: SUPPORT }],
      cc: [{ address: "chefe@grupoboavida.co.ao" }],
    };
    expect(isSupportOnlyInCc(envelope, SUPPORT)).toBe(false);
  });

  it("cria ticket quando o suporte está em Para e em Cc", () => {
    const envelope = { to: [{ address: SUPPORT }], cc: [{ address: SUPPORT }] };
    expect(isSupportOnlyInCc(envelope, SUPPORT)).toBe(false);
  });

  it("cria ticket quando não há Cc", () => {
    expect(isSupportOnlyInCc({ to: [{ address: SUPPORT }] }, SUPPORT)).toBe(false);
  });
});
