import type { KeysmithApi } from "../../shared/types";

declare global {
  interface Window {
    keysmith: KeysmithApi;
  }
}

export {};
