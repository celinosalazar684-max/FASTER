/* ==========================================================
   FASTER – CONFIGURAÇÃO
   Tudo o que muda por país/idioma está neste ficheiro.
   ========================================================== */

// Regiões: funcionalidades, contactos e vídeos por país (detetado pelo IP).
// features disponíveis: videos, whatsapp, mpesa, eft, quote
// Vídeos: preencha "youtube" com o ID do vídeo (ex.: "dQw4w9WgXcQ").
window.FASTER_REGIONS = {
  MZ: {
    name: { pt: "Moçambique", en: "Mozambique" },
    lang: "pt",
    features: ["videos", "whatsapp", "mpesa"],
    email: "info@faster.co.mz",
    phone: "+258 84 000 0000",
    whatsapp: "258840000000",
    address: { pt: "Maputo, Moçambique", en: "Maputo, Mozambique" },
    videos: [
      { youtube: "", title: { pt: "Como usar o produto em segurança", en: "How to use the product safely" } },
      { youtube: "", title: { pt: "Armazenamento e manuseamento", en: "Storage and handling" } },
      { youtube: "", title: { pt: "Perguntas frequentes", en: "Frequently asked questions" } }
    ]
  },
  ZA: {
    name: { pt: "África do Sul", en: "South Africa" },
    lang: "en",
    features: ["videos", "quote", "eft"],
    email: "info@faster.co.za",
    phone: "+27 11 000 0000",
    address: { pt: "Joanesburgo, África do Sul", en: "Johannesburg, South Africa" },
    videos: [
      { youtube: "", title: { pt: "Guia de utilização", en: "Product usage guide" } },
      { youtube: "", title: { pt: "Boas práticas de segurança", en: "Safety best practices" } }
    ]
  },
  // Qualquer outro país: sem vídeos/pagamentos locais, só contacto básico.
  OTHER: {
    name: { pt: "Internacional", en: "International" },
    lang: null, // usa o idioma do navegador
    features: [],
    email: "info@faster.co.za",
    phone: "+27 11 000 0000",
    address: { pt: "Moçambique · África do Sul", en: "Mozambique · South Africa" },
    videos: []
  }
};

// Serviços de geolocalização por IP (tentados por ordem; sem chave de API).
window.FASTER_GEO_ENDPOINTS = [
  { url: "https://get.geojs.io/v1/ip/country.json", pick: d => d.country },
  { url: "https://ipapi.co/json/", pick: d => d.country_code }
];

// Textos
window.FASTER_I18N = {
  pt: {
    "nav.product":"Produto","nav.benefits":"Vantagens","nav.videos":"Vídeos","nav.about":"Sobre","nav.contact":"Contacto",
    "hero.title":"Baratas Shell: qualidade que chega mais rápido.",
    "hero.lead":"A Faster fornece o produto Baratas Shell com entrega ágil, preços justos e apoio próximo em Moçambique e na África do Sul.",
    "hero.cta1":"Pedir orçamento","hero.cta2":"Conhecer o produto",
    "stats.markets":"Mercados","stats.quality":"Compromisso com a qualidade","stats.reply":"Resposta média",
    "product.title":"O produto","product.sub":"Baratas Shell – pensado para desempenho, consistência e bom preço.",
    "product.c1t":"Qualidade consistente","product.c1p":"Cada lote é verificado para garantir um resultado fiável.",
    "product.c2t":"Entrega rápida","product.c2p":"Logística eficiente para que nunca fique sem stock.",
    "product.c3t":"Preço competitivo","product.c3p":"Condições acessíveis para pequenos e grandes clientes.",
    "benefits.title":"Porquê a Faster",
    "benefits.b1":"Equipa local em cada mercado","benefits.b2":"Atendimento rápido e transparente",
    "benefits.b3":"Apoio na utilização do produto","benefits.b4":"Condições adaptadas a cada cliente",
    "videos.title":"Vídeos educativos","videos.sub":"Aprenda a utilizar o produto da forma correta e segura.",
    "videos.soon":"Vídeo em breve",
    "about.title":"Sobre a Faster",
    "about.p1":"A Faster é uma empresa focada em disponibilizar o produto Baratas Shell com rapidez e fiabilidade.",
    "about.p2":"Operamos em Moçambique e na África do Sul, com atendimento no idioma e nas condições de cada mercado.",
    "contact.title":"Fale connosco","contact.sub":"Envie-nos uma mensagem e respondemos em breve.","contact.wa":"Falar no WhatsApp",
    "form.name":"Nome","form.email":"Email","form.phone":"Telefone","form.qty":"Quantidade estimada","form.msg":"Mensagem","form.send":"Enviar mensagem",
    "form.ok":"Obrigado! A sua mensagem foi preparada no seu cliente de email.","form.err":"Preencha nome, email válido e mensagem.",
    "footer.rights":"Todos os direitos reservados.","footer.region":"Região","badge":"Mercado"
  },
  en: {
    "nav.product":"Product","nav.benefits":"Benefits","nav.videos":"Videos","nav.about":"About","nav.contact":"Contact",
    "hero.title":"Baratas Shell: quality that arrives faster.",
    "hero.lead":"Faster supplies the Baratas Shell product with quick delivery, fair prices and close support in South Africa and Mozambique.",
    "hero.cta1":"Request a quote","hero.cta2":"Explore the product",
    "stats.markets":"Markets","stats.quality":"Quality commitment","stats.reply":"Average reply time",
    "product.title":"The product","product.sub":"Baratas Shell – built for performance, consistency and value.",
    "product.c1t":"Consistent quality","product.c1p":"Every batch is checked to ensure reliable results.",
    "product.c2t":"Fast delivery","product.c2p":"Efficient logistics so you never run out of stock.",
    "product.c3t":"Competitive pricing","product.c3p":"Accessible terms for small and large customers.",
    "benefits.title":"Why Faster",
    "benefits.b1":"Local team in every market","benefits.b2":"Fast, transparent service",
    "benefits.b3":"Support on how to use the product","benefits.b4":"Terms tailored to each customer",
    "videos.title":"Educational videos","videos.sub":"Learn how to use the product correctly and safely.",
    "videos.soon":"Video coming soon",
    "about.title":"About Faster",
    "about.p1":"Faster is a company focused on delivering the Baratas Shell product quickly and reliably.",
    "about.p2":"We operate in South Africa and Mozambique, serving each market in its own language and terms.",
    "contact.title":"Get in touch","contact.sub":"Send us a message and we'll reply shortly.","contact.wa":"Chat on WhatsApp",
    "form.name":"Name","form.email":"Email","form.phone":"Phone","form.qty":"Estimated quantity","form.msg":"Message","form.send":"Send message",
    "form.ok":"Thank you! Your message has been prepared in your email app.","form.err":"Please enter your name, a valid email and a message.",
    "footer.rights":"All rights reserved.","footer.region":"Region","badge":"Market"
  }
};
