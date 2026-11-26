/* ==========================================================
   FASTER – CONFIGURAÇÃO (tudo o que muda por país/idioma)
   ========================================================== */

// features: videos, whatsapp, stores, partner
// Vídeos: preencha "youtube" com o ID do vídeo (ex.: "dQw4w9WgXcQ").
// Lojas:  { name, city, address, phone }  – vazio mostra "em breve".
window.FASTER_REGIONS = {
  MZ: {
    name: { pt: "Moçambique", en: "Mozambique" },
    lang: "pt",
    features: ["videos", "whatsapp", "stores", "partner"],
    email: "info@faster.co.mz",
    phone: "+258 84 000 0000",
    whatsapp: "258840000000",
    address: { pt: "Maputo, Moçambique", en: "Maputo, Mozambique" },
    videos: [
      { youtube: "", title: { pt: "Como aplicar o GEL FASTER", en: "How to apply GEL FASTER" } },
      { youtube: "", title: { pt: "Onde aplicar: cozinha e casa de banho", en: "Where to apply: kitchen and bathroom" } },
      { youtube: "", title: { pt: "Perguntas frequentes", en: "Frequently asked questions" } }
    ],
    stores: []
  },
  ZA: {
    name: { pt: "África do Sul", en: "South Africa" },
    lang: "en",
    features: ["videos", "stores", "partner"],
    email: "info@faster.co.za",
    phone: "+27 11 000 0000",
    address: { pt: "Joanesburgo, África do Sul", en: "Johannesburg, South Africa" },
    videos: [
      { youtube: "", title: { pt: "Como aplicar o GEL FASTER", en: "How to apply GEL FASTER" } },
      { youtube: "", title: { pt: "Onde aplicar: cozinha e casa de banho", en: "Where to apply: kitchen and bathroom" } }
    ],
    stores: []
  },
  OTHER: {
    name: { pt: "Internacional", en: "International" },
    lang: null,
    features: ["partner"],
    email: "info@faster.co.za",
    phone: "+27 11 000 0000",
    address: { pt: "Moçambique · África do Sul", en: "Mozambique · South Africa" },
    videos: [],
    stores: []
  }
};

window.FASTER_GEO_ENDPOINTS = [
  { url: "https://get.geojs.io/v1/ip/country.json", pick: d => d.country },
  { url: "https://ipapi.co/json/", pick: d => d.country_code }
];

window.FASTER_I18N = {
  pt: {
    "nav.home":"Home","nav.about":"Conheça a FASTER","nav.gel":"GEL FASTER","nav.videos":"Vídeos","nav.where":"Onde Encontrar","nav.partner":"Seja nosso parceiro","nav.contact":"Contactos","nav.buy":"Comprar Agora",
    "hero.l1":"Baratas?","hero.l2":"Deixa isso com a",
    "hero.p1":"Protegemos os seus espaços","hero.p2":"Eliminamos baratas","hero.p3":"Mais proteção, mais tranquilidade","hero.cta":"Conheça o produto",
    "about.kicker":"Sobre nós","about.title":"A primeira escolha contra baratas.",
    "about.p1":"A FASTER existe para devolver tranquilidade a casas, cozinhas e negócios.",
    "about.p2":"Trabalhamos com o GEL FASTER em Moçambique e na África do Sul, com apoio na língua e nas condições de cada mercado.",
    "gel.kicker":"O produto","gel.photo":"Foto do produto",
    "gel.lead":"O GEL FASTER foi feito para eliminar baratas e proteger os seus espaços.",
    "gel.c1t":"Protege","gel.c1p":"Proteção para casa, cozinha e negócio.",
    "gel.c2t":"Elimina","gel.c2p":"Ação direcionada contra baratas.",
    "gel.c3t":"Dá tranquilidade","gel.c3p":"Mais proteção, menos preocupações.",
    "videos.kicker":"Aprenda","videos.title":"Vídeos educativos","videos.sub":"Veja como usar o GEL FASTER da forma certa.","videos.soon":"Vídeo em breve",
    "where.kicker":"Compre","where.title":"Onde encontrar","where.sub":"Pontos de venda FASTER perto de si.",
    "where.empty":"A lista de pontos de venda está a ser preparada. Entre em contacto para saber onde comprar.","where.cta":"Perguntar onde comprar",
    "partner.kicker":"Parcerias","partner.title":"Seja nosso parceiro","partner.lead":"Distribuidores, retalhistas e revendedores: venda o GEL FASTER na sua região.",
    "partner.b1":"Produto de marca com procura","partner.b2":"Apoio comercial e material de divulgação","partner.b3":"Formação com os nossos vídeos educativos",
    "pf.company":"Empresa","pf.name":"Pessoa de contacto","pf.email":"Email","pf.phone":"Telefone","pf.type":"Tipo de parceria","pf.t1":"Distribuidor","pf.t2":"Retalhista","pf.t3":"Revendedor","pf.city":"Cidade / Província","pf.send":"Enviar candidatura",
    "contact.kicker":"Contactos","contact.title":"Fale connosco","contact.sub":"Respondemos o mais depressa possível.","contact.wa":"Falar no WhatsApp",
    "form.name":"Nome","form.email":"Email","form.msg":"Mensagem","form.send":"Enviar mensagem",
    "form.ok":"Obrigado! A mensagem foi preparada no seu email.","form.err":"Preencha os campos obrigatórios com um email válido.",
    "footer.rights":"Todos os direitos reservados.","footer.region":"Região","badge":"Mercado"
  },
  en: {
    "nav.home":"Home","nav.about":"About FASTER","nav.gel":"GEL FASTER","nav.videos":"Videos","nav.where":"Where to Buy","nav.partner":"Become a partner","nav.contact":"Contact","nav.buy":"Buy Now",
    "hero.l1":"Cockroaches?","hero.l2":"Leave it to",
    "hero.p1":"We protect your spaces","hero.p2":"We eliminate cockroaches","hero.p3":"More protection, more peace of mind","hero.cta":"Discover the product",
    "about.kicker":"About us","about.title":"The first choice against cockroaches.",
    "about.p1":"FASTER exists to bring peace of mind back to homes, kitchens and businesses.",
    "about.p2":"We work with GEL FASTER in South Africa and Mozambique, supporting each market in its own language and terms.",
    "gel.kicker":"The product","gel.photo":"Product photo",
    "gel.lead":"GEL FASTER is made to eliminate cockroaches and protect your spaces.",
    "gel.c1t":"Protects","gel.c1p":"Protection for your home, kitchen and business.",
    "gel.c2t":"Eliminates","gel.c2p":"Targeted action against cockroaches.",
    "gel.c3t":"Peace of mind","gel.c3p":"More protection, fewer worries.",
    "videos.kicker":"Learn","videos.title":"Educational videos","videos.sub":"See how to use GEL FASTER the right way.","videos.soon":"Video coming soon",
    "where.kicker":"Buy","where.title":"Where to buy","where.sub":"FASTER stockists near you.",
    "where.empty":"Our list of stockists is being prepared. Get in touch to find out where to buy.","where.cta":"Ask where to buy",
    "partner.kicker":"Partnerships","partner.title":"Become a partner","partner.lead":"Distributors, retailers and resellers: sell GEL FASTER in your region.",
    "partner.b1":"A branded product with demand","partner.b2":"Sales support and promotional material","partner.b3":"Training with our educational videos",
    "pf.company":"Company","pf.name":"Contact person","pf.email":"Email","pf.phone":"Phone","pf.type":"Partnership type","pf.t1":"Distributor","pf.t2":"Retailer","pf.t3":"Reseller","pf.city":"City / Province","pf.send":"Send application",
    "contact.kicker":"Contact","contact.title":"Get in touch","contact.sub":"We reply as soon as we can.","contact.wa":"Chat on WhatsApp",
    "form.name":"Name","form.email":"Email","form.msg":"Message","form.send":"Send message",
    "form.ok":"Thank you! Your message has been prepared in your email app.","form.err":"Please fill the required fields with a valid email.",
    "footer.rights":"All rights reserved.","footer.region":"Region","badge":"Market"
  }
};
