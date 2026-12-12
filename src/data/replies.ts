export type Category = "hard-no" | "too-early" | "referral" | "bounced" | "open";

export type Reply = {
  id: string;
  company: string;
  date: string;
  dateLabel: string;
  category: Category;
  automatic?: boolean;
  quote: string;
  translation: string;
};

export const CATEGORY_LABEL: Record<Category, string> = {
  "hard-no": "Hard no",
  "too-early": "Too early",
  referral: "Referral",
  bounced: "Bounced",
  open: "Open",
};

export const SENT = 170;

/**
 * One card per company. Threads are collapsed to the reply that actually
 * answered. Ticket robots are kept only when nobody wrote after them.
 * Town names are cut and marked […]. The Swedish is theirs.
 */
export const replies: Reply[] = [
  {
    id: "obenet",
    company: "Obenet",
    date: "2026-12-12",
    dateLabel: "12 December 2026",
    category: "too-early",
    quote:
      "Det är lite tidigt för oss att planera för praktikanter för 2028, du får gärna höra av dig 3–6 månader i förväg när det närmar sig.",
    translation:
      "Too early to plan interns for 2028. Write again three to six months before.",
  },
  {
    id: "elgiganten",
    company: "Elgiganten",
    date: "2026-12-11",
    dateLabel: "11 December 2026",
    category: "referral",
    quote:
      "Vad roligt att du är intresserad av att göra din APL hos oss! För möjligheten att utöva praktik inom IT, rekommenderar vi dig att kontakta de Elgiganten-butiker som finns i din närhet. Våra butiker hanterar sådana förfrågningar individuellt, och de kan ge dig den bästa informationen om aktuella möjligheter och hur du går vidare med din ansökan.\n\nFör att få kontakt med butikschefen eller den ansvariga för APL och praktik är det bäst att besöka någon av våra butiker […]. På plats kan personalen hjälpa dig att få rätt kontaktuppgifter och hänvisa dig till rätt person som hanterar sådana frågor. Vi lämnar tyvärr inte ut den informationen direkt via kundtjänst eftersom hanteringen av dessa ärenden sker lokalt i butiken.",
    translation:
      "Customer service will not give out a manager’s address. Go to a store near you. The store decides. They said this twice.",
  },
  {
    id: "webhallen",
    company: "Webhallen",
    date: "2026-12-11",
    dateLabel: "11 December 2026",
    category: "open",
    automatic: true,
    quote:
      "Vi har inte glömt dig!\n\nDu har nyligen startat ett ärende hos oss.\n\nVi kommer hantera ditt ärende så fort som möjligt.\n\nDetta är ett automatiskt meddelande, svar läses inte.",
    translation:
      "We have not forgotten you. We will handle the case as soon as we can. This is an automatic message. Replies are not read. The first mail, on 8 December, said a person would answer within a week. No person has.",
  },
  {
    id: "telenor",
    company: "Telenor",
    date: "2026-12-11",
    dateLabel: "11 December 2026",
    category: "referral",
    quote:
      "Jag har vidarebefordrat ditt mail internt då denna inkorg är kopplad till offentliga kunder som gör avrop på ett ramavtal.",
    translation:
      "This inbox is for public-sector customers on a framework contract. They forwarded the mail inside the company. No answer on the placement itself.",
  },
  {
    id: "inet",
    company: "Inet",
    date: "2026-12-10",
    dateLabel: "10 December 2026",
    category: "referral",
    quote:
      "Vad roligt att du är intresserad av att praktisera hos oss! Då du pluggar i […] gissar jag att det rör sig om våra […] butiker och då är det bäst att du kontaktar vår regionschef där, Gabriel Östergren.",
    translation:
      "Customer service guessed which stores and named a regional manager. That was the whole decision.",
  },
  {
    id: "springflod",
    company: "Springflod",
    date: "2026-12-10",
    dateLabel: "10 December 2026",
    category: "too-early",
    quote:
      "Tyvärr har vi sällan möjlighet att ta in studenter för APL. Och om vi har möjlighet att göra det våren/hösten 2028 är alldeles för tidigt att svara på nu. Du får gärna återkomma slutet av 2027 om du vill, men vi är i grunden inte ett IT-teknikföretag så du har troligen större chanser hos företag med större teknikfokus.",
    translation:
      "They rarely take APL students, and 2028 is too early to know. Write at the end of 2027. They also said they are not really an IT company.",
  },
  {
    id: "evroc",
    company: "Evroc",
    date: "2026-12-09",
    dateLabel: "9 December 2026",
    category: "hard-no",
    quote:
      "Tyvärr har vi inte möjlighet att ta emot personer för den typen av upplägg i den fas vi är i bolaget.\n\nDu är mer än välkommen att följa oss på Linkedin och höra av dig när du är klar med skolan och universitetsstudier.",
    translation:
      "Not in a phase where they can take this kind of placement. Follow them, and write again after school and university. A support robot had opened a ticket the day before. This is the real answer.",
  },
  {
    id: "cag",
    company: "CAG",
    date: "2026-12-09",
    dateLabel: "9 December 2026",
    category: "hard-no",
    quote: "Vi har ingen möjlighet.",
    translation: "We have no possibility. That was the entire reply.",
  },
  {
    id: "stokab",
    company: "Stokab",
    date: "2026-12-09",
    dateLabel: "9 December 2026",
    category: "hard-no",
    quote:
      "Tack för att du hör av dig till oss och för ditt intresse för att arbeta eller göra praktik hos oss. Just nu har vi tyvärr inga lediga tjänster och vi har heller inte möjlighet att ta emot eller hantera spontanansökningar eller praktikförfrågningar individuellt.\n\nPå grund av gällande GDPR-regler kan vi inte heller spara ansökningar för eventuella framtida rekryteringar. När vi har lediga tjänster publiceras de på vår hemsida, och vi hänvisar därför till att hålla utkik där.",
    translation:
      "They do not handle internship requests one by one. They will not keep the application. Watch the jobs page.",
  },
  {
    id: "captech",
    company: "Captech",
    date: "2026-12-09",
    dateLabel: "9 December 2026",
    category: "open",
    quote:
      "Innan jag drar detta vidare internt vill jag bara kolla om du är medveten om att vårt HQ ligger i […]? I […] har vi enbart ett säljkontor. All utveckling och produktion sker i […].",
    translation:
      "Before they pass it on, they want to know if I understand that the real work is at head office, and that the office I would be near is only sales. No yes. No no. Still open.",
  },
  {
    id: "just-name-it",
    company: "Just Name IT",
    date: "2026-12-09",
    dateLabel: "9 December 2026",
    category: "hard-no",
    quote:
      "Tack för din ansökan och för att du delade med dig av din bakgrund.\n\nTyvärr har vi redan våra LIA-platser tillsatta för den aktuella perioden och har därför inte möjlighet att ta in fler praktikanter just nu.",
    translation:
      "Thank you for the application. Their LIA places for the current period are already filled, so they cannot take more interns right now. I had asked about 2028.",
  },
  {
    id: "agile-work",
    company: "Agile Work",
    date: "2026-12-09",
    dateLabel: "9 December 2026",
    category: "hard-no",
    quote:
      "Vi har tyvärr begränsat med möjligheter att erbjuda praktikplats i nuläget. Vår organisation är relativt liten, och majoriteten av våra anställda är ute hos kund större delen av sin arbetstid. Jag tror därför inte att det blir ett bra upplägg för din utveckling att vara hos oss.",
    translation:
      "Limited room for an intern. The company is small, and most people are out at clients. They do not think it would be a good setup.",
  },
  {
    id: "decerno",
    company: "Decerno",
    date: "2026-12-09",
    dateLabel: "9 December 2026",
    category: "hard-no",
    quote:
      "Tack för ditt mail och ditt intresse av Decerno! Tyvärr har vi ingen möjlighet att ta emot APL-elever. Jag önskar dig lycka till i ditt fortsatta sökande!",
    translation: "No capacity to take APL students. Good luck with the search.",
  },
  {
    id: "nordlo",
    company: "Nordlo",
    date: "2026-12-08",
    dateLabel: "8 December 2026",
    category: "referral",
    quote:
      "Tack för din förfrågan. Jag misstänker att du i första hand söker praktikplats i […]? I så fall hänvisar jag dig gärna vidare till våra kollegor i […].\n\nVårt närmaste kontor från […] ligger i […]. Om det skulle vara av intresse så hjälper jag dig självklart med att ta din ansökan vidare till ansvarig hos oss, som får kika närmare på möjligheten om en praktikplats.\n\nÅterkom gärna om det låter intressant.",
    translation:
      "They pointed me to a different office, and offered to pass the application on if the farther office was interesting. The next day a reminder arrived. They were still waiting for me to answer.",
  },
  {
    id: "city-hosting",
    company: "City Hosting",
    date: "2026-12-08",
    dateLabel: "8 December 2026",
    category: "hard-no",
    quote:
      "Vi har tyvärr inte möjlighet att ta emot någon, då vi inte har personal på plats hela tiden (då det inte finns behov för detta).",
    translation:
      "They cannot take anyone. There is not staff on site all the time, because there is no need for it.",
  },
  {
    id: "thales",
    company: "Thales",
    date: "2026-12-08",
    dateLabel: "8 December 2026",
    category: "hard-no",
    quote:
      "Tack för ditt mail. Kul att du är intresserad av Thales. Tyvärr erbjuder vi inga APL-platser i vår verksamhet.",
    translation: "They do not offer APL placements. At all. That is the policy.",
  },
  {
    id: "prosystems",
    company: "Prosystems",
    date: "2026-12-08",
    dateLabel: "8 December 2026",
    category: "hard-no",
    quote:
      "Tack för att du hörde av dig och berättade lite om dig själv och dina intressen. Jag driver verksamheten hemifrån och arbetar numera i stor utsträckning med AI och automatisering. Mitt mål är att successivt automatisera så stora delar av arbetsflödet som möjligt.\n\nDärför tror jag tyvärr inte att jag kan erbjuda dig en APL-plats med den handledning och praktiska erfarenhet som du skulle behöva under din utbildning.",
    translation:
      "A one-person company, run from home, mostly automated. They cannot offer the supervision an APL placement needs.",
  },
  {
    id: "netilo",
    company: "Netilo",
    date: "2026-12-08",
    dateLabel: "8 December 2026",
    category: "too-early",
    quote:
      "Vi jobbar framför allt i lägre konsultuppdrag åt myndigheter som kräver säkerhetsklassning. Vi har några kunder utanför detta inom vanlig IT-drift, t.ex. företagsnätverk och Microsoft 365. Idag har vi tyvärr inte tillräckligt med sådana jobb för att ta emot en APL-elev, men det kan ju ändras till 2028. Så hör gärna av dig igen närmare inpå.",
    translation:
      "Most of the work needs security clearance. Not enough ordinary IT work to take an APL student today. It might change by 2028. Write again closer to the date.",
  },
  {
    id: "vmar",
    company: "VMAR IT",
    date: "2026-12-08",
    dateLabel: "8 December 2026",
    category: "too-early",
    quote:
      "Det kan hända att vi kan ta emot en praktikant under 2028. Hör av dig igen när det närmar sig så vet vi bättre.",
    translation:
      "They might be able to take an intern in 2028. Write again when it gets closer. They did not say no.",
  },
  {
    id: "forsvarsmakten",
    company: "Försvarsmakten",
    date: "2026-12-08",
    dateLabel: "8 December 2026",
    category: "too-early",
    quote:
      "Vad kul att du är intresserad av Försvarsmakten. Däremot är det lite för tidigt att säga om någon enhet tar emot APL under 2028.\n\nAntingen kan du återkomma något närmare alternativt hålla utkik på Försvarsmaktens hemsida där APL/praktikplatser publiceras under lediga tjänster.",
    translation:
      "Too early to say if any unit takes APL in 2028. Write closer to the date, or watch the jobs page, where placements are posted.",
  },
  {
    id: "aderian",
    company: "Aderian",
    date: "2026-12-08",
    dateLabel: "8 December 2026",
    category: "open",
    automatic: true,
    quote:
      "Tack för att ni kontaktar oss. Ert supportärende har blivit mottaget och registrerat i vårt system och vi kommer att höra av oss inom kort.",
    translation:
      "Ticket received. They said they would reply shortly. They have not.",
  },
  {
    id: "atea",
    company: "Atea",
    date: "2026-12-07",
    dateLabel: "7 December 2026",
    category: "bounced",
    automatic: true,
    quote:
      "Delivery has failed to these recipients or groups.\n\nThe email address you entered couldn't be found. Please check the recipient's email address and try to resend the message.\n\n550 5.1.10 RESOLVER.ADR.RecipientNotFound; Recipient not found by SMTP address lookup.",
    translation:
      "The address did not exist. The mail never arrived. I am not printing the address. It named a place.",
  },
  {
    id: "bahnhof",
    company: "Bahnhof",
    date: "2026-12-07",
    dateLabel: "7 December 2026",
    category: "open",
    automatic: true,
    quote:
      "Hej och tack för att du hör av dig till oss!\n\nVi har tagit emot ditt ärende och ber att få återkomma till dig så snart som möjligt.\n\nDet här är ett automatiskt meddelande, men du kan svara på det om du vill komplettera med ytterligare information.",
    translation:
      "Case received. They will get back as soon as they can. Automatic. No person has written since.",
  },
];

export function countCategory(category: Category) {
  return replies.filter((reply) => reply.category === category).length;
}

export const counts = {
  sent: SENT,
  hardNo: countCategory("hard-no"),
  tooEarly: countCategory("too-early"),
  referral: countCategory("referral"),
  bounced: countCategory("bounced"),
  open: countCategory("open"),
  total: replies.length,
};

export function repliesById(ids: string[]) {
  return ids.map((id) => {
    const reply = replies.find((item) => item.id === id);
    if (!reply) throw new Error(`Missing reply ${id}`);
    return reply;
  });
}
