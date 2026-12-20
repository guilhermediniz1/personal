// fonte única dos dados pessoais: página, json-ld, sitemap e llms.txt leem daqui.
// mude aqui e tudo acompanha — e copie os mesmos textos para linkedin, github etc.

export type Lang = "en" | "pt";

export const site = {
  url: "https://gdiniz.tech",
  name: "Guilherme Diniz",
  sameAs: [
    "https://www.linkedin.com/in/guilhermedinizl/",
    "https://github.com/guilhermediniz1",
  ],
  locality: "Bom Jesus do Itabapoana",
  region: "RJ",
  country: "BR",
  employer: { name: "RedFox Pay", url: "https://www.redfoxpay.com.br/" },
  company: { name: "DL Soluções de Software" },
  knowsAbout: [
    "web development",
    "java",
    "vue",
    "artificial intelligence",
    "ai agents",
    "software engineering",
    "process automation",
  ],
};

export const i18n = {
  en: {
    htmlLang: "en",
    hreflang: "en",
    role: "software engineer",
    tagline: "software engineer — web, java, vue, ai and agents",
    intro:
      "i'm guilherme, a software engineer working remotely from bom jesus do itabapoana, rj, brazil. i work with web, java, vue, ai and agents.",
    intro2: "i currently work at ",
    intro2End: " and i'm studying machine learning as a side project.",
    services: [
      {
        name: "web development",
        description:
          "websites and web applications built end to end, from the backend in java to the frontend in vue.",
      },
      {
        name: "ai process automation",
        description:
          "automation of repetitive processes using ai and agents, integrated into the tools your team already uses.",
      },
      {
        name: "software engineering",
        description:
          "architecture, code review and technical guidance to build software that is reliable and easy to maintain.",
      },
    ],
    t: {
      home: "home",
      blog: "blog",
      services: "services",
      recent: "recent posts",
      latest: "latest posts",
      photos: "photos",
      archive: "archive",
      all: "all",
      more: "more posts →",
      none: "no posts yet.",
      notFound: "page not found",
      switchTo: "português",
    },
    months: [
      "jan",
      "feb",
      "mar",
      "apr",
      "may",
      "jun",
      "jul",
      "aug",
      "sep",
      "oct",
      "nov",
      "dec",
    ],
  },
  pt: {
    htmlLang: "pt-BR",
    hreflang: "pt-BR",
    role: "engenheiro de software",
    tagline: "engenheiro de software — web, java, vue, ia e agentes",
    intro:
      "sou guilherme, engenheiro de software de bom jesus do itabapoana, rj. trabalho com web, java, vue, ia e agentes.",
    intro2: "hoje trabalho na ",
    intro2End: " e estou estudando machine learning como projeto paralelo.",
    services: [
      {
        name: "desenvolvimento web",
        description:
          "sites e aplicações web feitos de ponta a ponta, do backend em java ao frontend em vue.",
      },
      {
        name: "automação de processos com ia",
        description:
          "automação de processos repetitivos com ia e agentes, integrada às ferramentas que o seu time já usa.",
      },
      {
        name: "engenharia de software",
        description:
          "arquitetura, revisão de código e orientação técnica para construir software confiável e fácil de manter.",
      },
    ],
    t: {
      home: "início",
      blog: "blog",
      services: "serviços",
      recent: "posts recentes",
      latest: "últimos posts",
      photos: "fotos",
      archive: "arquivo",
      all: "todos",
      more: "mais posts →",
      none: "nenhum post ainda.",
      notFound: "página não encontrada",
      switchTo: "english",
    },
    months: [
      "jan",
      "fev",
      "mar",
      "abr",
      "mai",
      "jun",
      "jul",
      "ago",
      "set",
      "out",
      "nov",
      "dez",
    ],
  },
} as const;

// url absoluta como o github pages serve: com barra no final (exceto a raiz)
export const absUrl = (path: string) =>
  site.url + (path === "/" ? "/" : path.replace(/\/$/, "") + "/");

export const langOf = (path: string): Lang =>
  path === "/pt" || path.startsWith("/pt/") ? "pt" : "en";

// páginas com slug diferente entre idiomas; posts usam o mesmo slug nos dois
const slugMap: Record<string, string> = {};

export function altPath(path: string): string {
  const p = path.replace(/\/$/, "") || "/";
  const pt = Object.entries(slugMap).find(([, v]) => v === p);
  if (pt) return pt[0];
  if (slugMap[p]) return slugMap[p];
  if (langOf(p) === "pt") return p.slice(3) || "/";
  return p === "/" ? "/pt" : "/pt" + p;
}

export const collections = (lang: Lang) =>
  ({
    pages: lang === "en" ? "pages_en" : "pages_pt",
    posts: lang === "en" ? "posts_en" : "posts_pt",
  }) as const;

// json-ld: o mesmo texto de serviços que aparece na página
export function personJsonLd(lang: Lang) {
  const L = i18n[lang];
  const id = site.url + "/#person";
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": id,
        name: site.name,
        url: site.url,
        image: site.url + "/media/me.jpg",
        jobTitle: L.role,
        description: L.tagline,
        worksFor: {
          "@type": "Organization",
          name: site.employer.name,
          url: site.employer.url,
        },
        address: {
          "@type": "PostalAddress",
          addressLocality: site.locality,
          addressRegion: site.region,
          addressCountry: site.country,
        },
        sameAs: site.sameAs,
        knowsAbout: site.knowsAbout,
        makesOffer: L.services.map((s) => ({
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: s.name,
            description: s.description,
            provider: { "@id": id },
          },
        })),
      },
      {
        "@type": "Organization",
        "@id": site.url + "/#company",
        name: site.company.name,
        founder: { "@id": id },
        address: {
          "@type": "PostalAddress",
          addressLocality: site.locality,
          addressRegion: site.region,
          addressCountry: site.country,
        },
      },
      {
        "@type": "WebSite",
        "@id": site.url + "/#website",
        url: site.url,
        name: site.name,
        inLanguage: L.htmlLang,
        author: { "@id": id },
      },
    ],
  };
}
