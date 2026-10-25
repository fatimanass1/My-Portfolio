import type { Messages } from "./messages";
import type { Locale } from "./routing";

// Gives full autocomplete + type checking for every translation key.
declare module "next-intl" {
  interface AppConfig {
    Locale: Locale;
    Messages: Messages;
  }
}
