/* ==========================================================
   FASTER – CONFIGURAÇÃO POR MERCADO (protótipo)
   Mercado e idioma são independentes. Canais sem valor não aparecem.
   features: videos, whatsapp, stores, partner
   ========================================================== */
window.FASTER_REGIONS = {
  MZ: {
    name: { pt: "Moçambique", en: "Mozambique" },
    defaultLang: "pt", langs: ["pt", "en"],
    features: ["videos", "whatsapp", "stores", "partner"],
    email: "info@faster.co.mz", phone: "+258 84 000 0000", whatsapp: "258840000000",
    address: { pt: "Maputo, Moçambique", en: "Maputo, Mozambique" },
    socials: [],                       // ex.: { type: "facebook", url: "https://..." }
    provinces: ["Cabo Delgado","Gaza","Inhambane","Manica","Maputo (Cidade)","Maputo (Província)","Nampula","Niassa","Sofala","Tete","Zambézia"],
    stores: []                         // { name, province, city, address, phone, verified: true }
  },
  ZA: {
    name: { pt: "África do Sul", en: "South Africa" },
    defaultLang: "en", langs: ["en", "pt"],
    features: ["videos", "partner"],
    email: "info@faster.co.za", phone: "+27 11 000 0000", whatsapp: "",
    address: { pt: "Joanesburgo, África do Sul", en: "Johannesburg, South Africa" },
    socials: [],
    provinces: [], stores: []
  }
};
window.FASTER_DEFAULT_MARKET = "MZ";
// Endpoint próprio (função de borda) que devolve só { country: "MZ" }. Ainda não existe: o site funciona sem ele.
window.FASTER_GEO_URL = "/geo";

window.FASTER_VIDEOS = [
  { cat: "use",    title: { pt: "Como aplicar o GEL FASTER", en: "How to apply GEL FASTER" } },
  { cat: "product",title: { pt: "Conheça o produto", en: "Meet the product" } },
  { cat: "prevent",title: { pt: "Como prevenir baratas", en: "How to prevent cockroaches" } },
  { cat: "faq",    title: { pt: "Perguntas frequentes", en: "Frequently asked questions" } },
  { cat: "promo",  title: { pt: "FASTER: Deixa isso comigo!", en: "FASTER: Leave it to me!" } }
];

window.FASTER_I18N = {
  pt: {
    "nav.home":"Home","nav.about":"Conheça a FASTER","nav.gel":"GEL FASTER","nav.videos":"Vídeos","nav.where":"Onde Encontrar","nav.partner":"Seja nosso parceiro","nav.contact":"Contactos","nav.buy":"Comprar Agora",
    "hero.l1":"Baratas?","hero.l2":"Deixa isso com a",
    "hero.p1":"Protegemos os seus espaços","hero.p2":"Eliminamos baratas","hero.p3":"Mais proteção, mais tranquilidade","hero.cta":"Conheça o produto",
    "about.kicker":"Conheça a FASTER","about.title":"Uma marca feita para ser a primeira escolha.",
    "about.p1":"A FASTER é uma marca de soluções para o controlo de baratas.",
    "about.p2":"Queremos ser uma marca reconhecível, profissional e próxima, para famílias, empresas, estabelecimentos, distribuidores e revendedores.",
    "about.m":"Missão","about.mp":"A definir com a equipa FASTER.","about.v":"Visão","about.vp":"A definir com a equipa FASTER.","about.val":"Valores","about.valp":"A definir com a equipa FASTER.",
    "draft":"Textos provisórios, a validar.",
    "gel.photo":"Imagem oficial do produto em falta","gel.lead":"A solução FASTER para o controlo de baratas.",
    "gel.c1t":"Características","gel.c1p":"Informação oficial a incluir.","gel.c2t":"Modo de utilização","gel.c2p":"Informação oficial a incluir.","gel.c3t":"Segurança","gel.c3p":"Informação oficial a incluir.",
    "gel.draft":"Sem afirmações sobre o produto até haver documentação oficial.",
    "videos.kicker":"Aprenda","videos.title":"Vídeos","videos.sub":"Veja como usar o produto e como prevenir baratas.","videos.soon":"Vídeo em breve",
    "cat.all":"Todos","cat.use":"Como usar","cat.product":"O produto","cat.prevent":"Prevenção","cat.faq":"Perguntas","cat.promo":"Promocionais",
    "where.kicker":"Compre","where.title":"Onde encontrar","where.sub":"Pesquise por província ou cidade.",
    "where.prov":"Província","where.city":"Cidade","where.all":"Todas as províncias","where.map":"Mapa em breve",
    "where.empty":"Ainda não há pontos de venda listados. Contacte-nos para saber onde comprar.","where.cta":"Falar connosco",
    "where.disc":"Confirme a disponibilidade diretamente com o estabelecimento.",
    "where.nt":"Ainda não disponível na África do Sul","where.np":"Estamos a preparar esta funcionalidade. Entretanto, fale connosco.",
    "partner.kicker":"Parcerias","partner.title":"Seja nosso parceiro","partner.lead":"Comerciantes, distribuidores e empresas: venda a FASTER na sua região.",
    "partner.b1":"Marca com identidade forte","partner.b2":"Apoio comercial e material de divulgação","partner.b3":"Vídeos educativos para formar a sua equipa",
    "pf.company":"Empresa","pf.name":"Pessoa de contacto","pf.email":"Email","pf.phone":"Telefone","pf.type":"Tipo de parceria","pf.t1":"Distribuidor","pf.t2":"Retalhista","pf.t3":"Revendedor","pf.city":"Cidade / Província","pf.send":"Enviar candidatura",
    "contact.kicker":"Contactos","contact.title":"Fale connosco","contact.sub":"Respondemos o mais depressa possível.","contact.wa":"Falar no WhatsApp",
    "form.name":"Nome","form.email":"Email","form.msg":"Mensagem","form.send":"Enviar mensagem",
    "form.ok":"Obrigado! A mensagem foi preparada no seu email.","form.err":"Preencha os campos obrigatórios com um email válido.",
    "footer.rights":"Todos os direitos reservados.","footer.region":"Mercado","badge":"Mercado",
    "sug.to":"Parece que está em {c}. Ver o site para {c}?","sug.yes":"Sim","sug.no":"Manter"
  },
  en: {
    "nav.home":"Home","nav.about":"About FASTER","nav.gel":"GEL FASTER","nav.videos":"Videos","nav.where":"Where to Buy","nav.partner":"Become a partner","nav.contact":"Contact","nav.buy":"Buy Now",
    "hero.l1":"Cockroaches?","hero.l2":"Leave it to",
    "hero.p1":"We protect your spaces","hero.p2":"We eliminate cockroaches","hero.p3":"More protection, more peace of mind","hero.cta":"Discover the product",
    "about.kicker":"About FASTER","about.title":"A brand made to be the first choice.",
    "about.p1":"FASTER is a brand of cockroach-control solutions.",
    "about.p2":"We want to be a recognisable, professional and approachable brand for families, businesses, shops, distributors and resellers.",
    "about.m":"Mission","about.mp":"To be defined with the FASTER team.","about.v":"Vision","about.vp":"To be defined with the FASTER team.","about.val":"Values","about.valp":"To be defined with the FASTER team.",
    "draft":"Draft copy, to be validated.",
    "gel.photo":"Official product image missing","gel.lead":"The FASTER solution for cockroach control.",
    "gel.c1t":"Features","gel.c1p":"Official information to be added.","gel.c2t":"How to use","gel.c2p":"Official information to be added.","gel.c3t":"Safety","gel.c3p":"Official information to be added.",
    "gel.draft":"No product claims until official documentation is available.",
    "videos.kicker":"Learn","videos.title":"Videos","videos.sub":"See how to use the product and how to prevent cockroaches.","videos.soon":"Video coming soon",
    "cat.all":"All","cat.use":"How to use","cat.product":"The product","cat.prevent":"Prevention","cat.faq":"FAQ","cat.promo":"Promotional",
    "where.kicker":"Buy","where.title":"Where to buy","where.sub":"Search by province or city.",
    "where.prov":"Province","where.city":"City","where.all":"All provinces","where.map":"Map coming soon",
    "where.empty":"No stockists listed yet. Get in touch to find out where to buy.","where.cta":"Contact us",
    "where.disc":"Please confirm availability directly with the store.",
    "where.nt":"Not yet available in South Africa","where.np":"We are preparing this feature. In the meantime, get in touch.",
    "partner.kicker":"Partnerships","partner.title":"Become a partner","partner.lead":"Retailers, distributors and businesses: sell FASTER in your region.",
    "partner.b1":"A brand with a strong identity","partner.b2":"Sales support and promotional material","partner.b3":"Educational videos to train your team",
    "pf.company":"Company","pf.name":"Contact person","pf.email":"Email","pf.phone":"Phone","pf.type":"Partnership type","pf.t1":"Distributor","pf.t2":"Retailer","pf.t3":"Reseller","pf.city":"City / Province","pf.send":"Send application",
    "contact.kicker":"Contact","contact.title":"Get in touch","contact.sub":"We reply as soon as we can.","contact.wa":"Chat on WhatsApp",
    "form.name":"Name","form.email":"Email","form.msg":"Message","form.send":"Send message",
    "form.ok":"Thank you! Your message has been prepared in your email app.","form.err":"Please fill the required fields with a valid email.",
    "footer.rights":"All rights reserved.","footer.region":"Market","badge":"Market",
    "sug.to":"It looks like you are in {c}. View the {c} site?","sug.yes":"Yes","sug.no":"Stay"
  }
};
