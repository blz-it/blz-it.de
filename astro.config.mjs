// @ts-check
import react from "@astrojs/react";
import tailwindcss from "@tailwindcss/vite";
import icon from "astro-icon";
import { defineConfig } from "astro/config";
import { isRegistrationEnabled } from "./src/config";
import { defaultLang, languages } from "./src/i18n/constants";

// https://astro.build/config
export default defineConfig({
  i18n: {
    defaultLocale: defaultLang,
    locales: Object.keys(languages),
  },
  integrations: [react(), icon()],
  vite: { plugins: [tailwindcss()] },
  site: "https://blz-it.de",
  redirects: {
    ...(isRegistrationEnabled ? {} : { "/anmeldung": "/" }),
    "/de/anmeldung": "/anmeldung",
    "/de/imprint": "/imprint",
    "/de/our-team": "/our-team",
    "/de/privacy": "/privacy",
    "/de/skill08": "/mobile-applications-development",
    "/de/skill09": "/software-applications-development",
    "/it-software-solutions-for-business": "/software-applications-development",
    "/en/it-software-solutions-for-business":
      "/en/software-applications-development",
  },
});
