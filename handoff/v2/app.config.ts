// Release-állapot és tartalmi kapcsolók.
// A Figma "Release" változógyűjteményének megfelelője (módok: Koncepció / Launch).
// Szöveg NINCS itt: a szövegek az i18n/locales/hu.json és en.json fájlokban élnek.
// Élesítés előtti TODO-kör: a releaseMode itt "launch" marad, a kapcsolókat Jocc állítja.

type ReleaseFlags = {
  showWork: boolean;          // Munkák szekció ÉS a "Munkák" menüpont együtt
  showTestimonials: boolean;  // Ajánlások szekció
  showContactQuote: boolean;  // a Kapcsolat melletti idézet
  showClients: boolean;       // "Projektek, amelyeken dolgoztam" sor egésze
};

const presets: Record<"concept" | "launch", ReleaseFlags> = {
  concept: { showWork: true, showTestimonials: true, showContactQuote: true, showClients: true },
  launch: { showWork: false, showTestimonials: false, showContactQuote: false, showClients: true },
};

const releaseMode: "concept" | "launch" = "launch";

export default defineAppConfig({
  release: {
    mode: releaseMode,
    ...presets[releaseMode],
  },

  // Elérhetőségi badge dátuma (Figma: content/available-updated). Egy helyen szerkeszthető.
  availabilityUpdated: "2026. dec.",

  // Projektnévsor. Nevenként kapcsolható; ha egyik sem látszik, a teljes sor eltűnik.
  // A nevek nem fordítandók, ezért vannak itt és nem az i18n fájlokban.
  clients: [
    { name: "Generali", show: true },
    { name: "Genertel", show: true },
    { name: "Bupa", show: true },
    { name: "Fundamenta", show: true },
    { name: "Motibro", show: true },
    { name: "Magyar Posta", show: true },
  ],

  // Munkák kártyák meta-adatai. A szöveg a hu/en.json work.items tömbjében van, azonos sorrendben.
  // status: "coming-soon" = nem kattintható, "Esettanulmány hamarosan"; "published" = link a caseUrl-re.
  workItems: [
    { size: "large", status: "coming-soon", caseUrl: "", tags: ["design-system", "termektervezes"] },
    { size: "small", status: "coming-soon", caseUrl: "", tags: ["design-system", "treningek"] },
    { size: "small", status: "coming-soon", caseUrl: "", tags: ["design-system", "termektervezes"] },
  ],

  // Kapcsolatgomb: ha bookingUrl üres, az e-mail állapot él (mailto). Halott gomb élesben nem lehet.
  contact: {
    bookingUrl: "",
  },

  // Stílus- és témaváltó alapértéke (html data-style / data-theme).
  theme: {
    defaultStyle: "hybrid" as "hybrid" | "modern" | "brutalist",
    defaultTheme: "light" as "light" | "dark",
  },
});
