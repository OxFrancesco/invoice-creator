import { getSenderProfiles, getTemplates, getLastInvoiceNumber } from "./template-storage";
import type { ClientTemplate, SenderProfile } from "./types";

export interface InitialData {
  profiles: SenderProfile[];
  clientTemplates: ClientTemplate[];
  lastNum: number | null;
}

export async function fetchInitialData(): Promise<InitialData> {
  const [profiles, clientTemplates, lastNum] = await Promise.all([
    getSenderProfiles(),
    getTemplates(),
    getLastInvoiceNumber(),
  ]);
  return { profiles, clientTemplates, lastNum };
}
