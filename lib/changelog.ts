// Public changelog shown on /nyt. Keep every line factual: only things that are
// merged and shipping. Lines with `pending: true` are NOT rendered; flip them
// (or delete the flag) once the work is merged into that platform's main
// branch and included in the release named in `version`.

export type ChangelogPlatform = "extension" | "android" | "ios"

export type ChangelogItem = {
  text: string
  /** Not merged yet. Hidden on the site until the flag is removed. */
  pending?: boolean
}

export type ChangelogGroup = {
  title: string
  items: ChangelogItem[]
}

export type ChangelogSection = {
  platform: ChangelogPlatform
  label: string
  version: string
  groups: ChangelogGroup[]
}

export type ChangelogEntry = {
  id: string
  date: string // ISO yyyy-mm-dd
  title: string
  intro: string
  sections: ChangelogSection[]
}

export const CHANGELOG: ChangelogEntry[] = [
  {
    id: "den-store-opdatering",
    date: "2026-12-13",
    title: "Den store opdatering",
    intro:
      "De sidste uger har handlet om én ting: BetterLectio må aldrig være dårligere end almindelig Lectio. Så først har vi rettet det, der drillede, og bagefter har vi bygget nyt.",
    sections: [
      {
        platform: "extension",
        label: "Browser-udvidelsen",
        version: "0.0.50",
        groups: [
          {
            title: "Mere stabil",
            items: [
              { text: "Fravær-% virker igen efter Lectios opdatering." },
              {
                text: "Langt færre tilfældige log-ud. Vi forudindlæser ikke længere sider, der kan logge dig ud.",
              },
              {
                text: "Sikkerhedsnet: fejler en side, eller bliver den aldrig klar, viser vi automatisk almindelig Lectio i stedet for en blank side.",
              },
              {
                text: "Beskeder sendes aldrig dobbelt, og vi tjekker, at gem og aflever faktisk gik igennem.",
              },
              {
                text: "“Sendt med BetterLectio” kommer kun med i beskeder til andre elever, aldrig til lærere.",
              },
              {
                text: "Vi viser aldrig navne, som Lectio holder skjult (navnebeskyttelse).",
              },
              {
                text: "Rettet: uge 1 og årsskiftet, tastaturgenveje, gem kontaktinfo på profilen, sortering af dokumenter, datoer på lektier, eksamensbrikker og 7-dages uger.",
              },
              {
                text: "Lektie-flueben forsvinder ikke længere, hvis synkroniseringen fejler.",
              },
            ],
          },
          {
            title: "Nyt",
            items: [
              {
                text: "Karakterer: vægtet snit, snit pr. niveau, kvotient-estimat og “hvad nu hvis”-tilstand. Lectios officielle eksamensresultat vinder altid.",
              },
              {
                text: "Fravær: prognose med risikomærker, tendens og hvor mange moduler du kan misse, før du rammer grænsen.",
              },
              {
                text: "Kalender-abonnement: dit skema i Google Kalender, Apple Kalender eller Outlook. Opdateres automatisk.",
              },
              {
                text: "Notifikationer, mens Lectio er åben: aflyste og ændrede timer, lokaler, beskeder, afleveringer, frister og karakterer. Med stille timer om natten.",
              },
              {
                text: "Skema: lærerens titel på timen først, dagens noter (fuld, kompakt eller skjult) og flere detaljer i timens popup.",
              },
              {
                text: "Forside: “I aften”-kort med lektier og frister til næste skoledag, egne to-dos og nedtællinger.",
              },
              {
                text: "Opgaver: alle opgaver vises som standard, plus grupper for “Mangler” og “Venter på svar”.",
              },
              { text: "Hurtigere: mindre kode at indlæse på hver side." },
              {
                text: "Beta: “Øjeblikkelig navigation” kan slås til i indstillingerne.",
              },
              {
                text: "Fravær vist direkte i skemaet: fravær-%, manglende årsag eller godskrevet på den enkelte time. Klik for at angive årsag.",
              },
              {
                text: "Nyt design til beskeder: mapper, trådliste og samtale side om side, beskeder vist som en chat, hurtigfiltre for ulæste og flag og tastaturgenveje.",
              },
              {
                text: "Karakterer: vælg skoleår, og se karaktermeddelelser og valgfag direkte fra siden.",
              },
              {
                text: "Skema: nedtælling for flere timer på én gang, fuldskærm og valgfri procentvisning. Frister dækker ikke længere timens tekst.",
              },
              {
                text: "Spørgeskemaer har fået nyt, mere luftigt design, så de er nemmere at udfylde.",
              },
              {
                text: "Kladder: ikke-sendte beskeder, kommentarer og fraværsårsager gemmes lokalt og gendannes, hvis siden lukker.",
              },
              {
                text: "Er Lectio nede, eller er du offline, viser vi din seneste kopi af lektier, opgaver, karakterer, fravær og skema.",
              },
              {
                text: "Forside: flyt og skjul kortene, som du vil.",
              },
              {
                text: "Chrome og Edge: knappen i værktøjslinjen viser næste time og ulæste beskeder.",
              },
            ],
          },
        ],
      },
      {
        platform: "android",
        label: "Android",
        version: "1.0.8",
        groups: [
          {
            title: "Rettet og forbedret",
            items: [
              {
                text: "Langt færre log-ud. Sessionen holdes sammen, også når flere ting henter på én gang.",
              },
              { text: "Fravær-% virker igen." },
              {
                text: "Beskeder og svar sendes aldrig dobbelt. Er appen i tvivl, siger den det i stedet for at prøve igen.",
              },
              { text: "Lærerens titel på timen vises i skemaet." },
              { text: "Rigtige datoer og ugenumre hen over nytår." },
              {
                text: "Rettet nedbrud på ældre Android-versioner og i Modulregnskab.",
              },
              {
                text: "Fejl ved læst/ulæst, slet og flag på beskeder bliver vist i stedet for at blive skjult.",
              },
              {
                text: "Vi viser aldrig navne, som Lectio holder skjult (navnebeskyttelse).",
              },
            ],
          },
          {
            title: "Nyt",
            items: [
              {
                text: "Spørgeskemaer: se og udfyld dem direkte i appen.",
              },
              {
                text: "Påmindelser om frister 24 og 2 timer før, og en valgfri aftenoversigt over morgendagens lektier.",
              },
              {
                text: "Notifikationer om skemaændringer siger, hvilken dag det gælder, og åbner dagen i skemaet.",
              },
              {
                text: "Opgaver: præcist afleveringstidspunkt, og lærerens filer og dine afleveringer kan åbnes.",
              },
              {
                text: "Kalender-abonnement: dit skema i Google Kalender, Apple Kalender eller Outlook.",
              },
            ],
          },
        ],
      },
      {
        platform: "ios",
        label: "iOS",
        version: "1.11",
        groups: [
          {
            title: "Rettet og forbedret",
            items: [
              { text: "Fravær-% virker igen." },
              { text: "Rigtige ugenumre og lektiedatoer hen over nytår." },
              { text: "Markér som læst/ulæst virker igen." },
              // Merged via bettermobile-mobile PR #11 (overhaul RC, incl. #4 #5 #7 #8 #13)
              { text: "Langt færre log-ud." },
              { text: "Beskeder og svar sendes aldrig dobbelt." },
              { text: "Aktiviteter over flere dage vises med de rigtige tider." },
              {
                text: "Timerne i skemaet er lige så høje som selve timen, så korte timer ikke ser længere ud.",
              },
              {
                text: "Vi viser aldrig navne, som Lectio holder skjult (navnebeskyttelse).",
              },
            ],
          },
          {
            title: "Nyt",
            items: [
              {
                text: "Nye skærme: Studieplan, Modulregnskab og Ledige lokaler.",
              },
              { text: "Dokumenter: gennemse mapper og åbn filer i appen." },
              {
                text: "Kladder: svar og nye beskeder gemmes lokalt og gendannes, til de er sendt.",
              },
              {
                text: "Spørgeskemaer: se og udfyld dem direkte i appen.",
              },
              {
                text: "Kalender-abonnement: dit skema i Google Kalender, Apple Kalender eller Outlook.",
              },
            ],
          },
        ],
      },
    ],
  },
]

/** The changelog with unmerged (`pending`) lines and empty groups removed. */
export function publishedChangelog(): ChangelogEntry[] {
  return CHANGELOG.map((entry) => ({
    ...entry,
    sections: entry.sections
      .map((section) => ({
        ...section,
        groups: section.groups
          .map((group) => ({
            ...group,
            items: group.items.filter((item) => !item.pending),
          }))
          .filter((group) => group.items.length > 0),
      }))
      .filter((section) => section.groups.length > 0),
  }))
}
