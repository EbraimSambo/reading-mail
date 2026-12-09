import type { MessageEnvelopeObject } from "imapflow";

type Address = { address?: string };

function containsAddress(list: Address[] | undefined, target: string): boolean {
  const normalized = target.trim().toLowerCase();
  return (list ?? []).some(
    (a) => (a.address ?? "").trim().toLowerCase() === normalized
  );
}

/**
 * Indica se a caixa de suporte foi apenas copiada (Cc) no e-mail,
 * sem constar como destinatário principal (Para). Nesses casos o e-mail
 * é apenas informativo e não deve gerar ticket.
 */
export function isSupportOnlyInCc(
  envelope: Pick<MessageEnvelopeObject, "to" | "cc">,
  supportAddress: string
): boolean {
  return (
    containsAddress(envelope.cc, supportAddress) &&
    !containsAddress(envelope.to, supportAddress)
  );
}
