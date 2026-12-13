/* ==========================================================
   FASTER – CONFIGURAÇÃO POR MERCADO (protótipo)
   Mercado e idioma são independentes. Canais sem valor não aparecem.
   features: videos, whatsapp, stores, partner
   ========================================================== */
window.FASTER_REGIONS = {
  MZ: {
    name: { pt: "Moçambique", en: "Mozambique" },
    defaultLang: "pt", langs: ["pt", "en"],
    features: ["videos", "stores", "partner"],
    // Dados do vídeo oficial. WhatsApp e email ainda por confirmar (campos vazios não aparecem).
    email: "",
    phones: ["+258 82 450 8350", "+258 84 450 8350"],
    whatsapp: "",                       // ex.: "258844508350" (ativa o botão de WhatsApp)
    address: { pt: "Rua Kamba Simango, Nº 370-R/C", en: "Rua Kamba Simango, No. 370-R/C" },
    socials: [],                        // ex.: { type: "facebook", url: "https://..." }
    provinces: ["Cabo Delgado","Gaza","Inhambane","Manica","Maputo (Cidade)","Maputo (Província)","Nampula","Niassa","Sofala","Tete","Zambézia"],
    stores: []                          // { name, province, city, address, phone, verified: true }
  },
  ZA: {
    name: { pt: "África do Sul", en: "South Africa" },
    defaultLang: "en", langs: ["en", "pt"],
    features: ["videos", "partner"],
    email: "", phones: [], whatsapp: "", address: { pt: "", en: "" },
    socials: [], provinces: [], stores: []
  }
};
window.FASTER_DEFAULT_MARKET = "MZ";
// Endpoint próprio (função de borda) que devolve só { country: "MZ" }. Ainda não existe: o site funciona sem ele.
window.FASTER_GEO_URL = "/geo";

// Vídeos. O primeiro é o vídeo oficial (em português). Os restantes são marcadores.
window.FASTER_VIDEOS = [
  { cat: "promo", lang: "pt", file: "assets/video/faster-promo.mp4", poster: "assets/video/faster-promo-poster.webp",
    title: { pt: "FASTER: Elas correm, mas não escapam", en: "FASTER: They run, but they can't escape" } },
  { cat: "use",    title: { pt: "Como aplicar o GEL FASTER", en: "How to apply GEL FASTER" } },
  { cat: "prevent",title: { pt: "Como prevenir baratas", en: "How to prevent cockroaches" } },
  { cat: "faq",    title: { pt: "Perguntas frequentes", en: "Frequently asked questions" } }
];

window.FASTER_I18N = {
  pt: {
    "order.kicker":"Pedido rápido","order.title":"Faça o seu pedido","order.sub":"Preencha os dados e a mensagem do pedido segue por WhatsApp para confirmarmos consigo.","order.note":"Sem pagamento online nesta fase. O pedido é confirmado diretamente com a equipa.","order.phone":"Telefone","order.qty":"Quantidade","order.place":"Local de entrega","order.send":"Enviar pedido","order.none":"O WhatsApp ainda não está configurado para este mercado. Use os contactos indicados.","order.msg":"Pedido FASTER",
    "nav.home":"Home","nav.about":"Conheça a FASTER","nav.gel":"GEL FASTER","nav.videos":"Vídeos","nav.where":"Onde Encontrar","nav.partner":"Seja nosso parceiro","nav.contact":"Contactos","nav.buy":"Comprar Agora",
    "hero.l1":"Baratas?","hero.l2":"Deixa isso com a",
    "hero.p1":"Protegemos os seus espaços","hero.p2":"Eliminamos baratas","hero.p3":"Mais proteção, mais tranquilidade","hero.cta":"Conheça o produto",
    "about.kicker":"Conheça a FASTER","about.title":"Uma marca feita para ser a primeira escolha.",
    "about.p1":"A FASTER é uma marca de soluções para o controlo de baratas.",
    "about.p2":"Queremos ser uma marca reconhecível, profissional e próxima, para famílias, empresas, estabelecimentos, distribuidores e revendedores.",
    "about.quote":"Elas correm, mas não escapam.",
    "about.m":"Missão","about.mp":"A definir com a equipa FASTER.","about.v":"Visão","about.vp":"A definir com a equipa FASTER.","about.val":"Valores","about.valp":"A definir com a equipa FASTER.",
    "draft":"Textos provisórios, a validar.",
    "uses.kicker":"Onde usar","uses.title":"Ambientes sob ameaça","uses.sub":"Baratas não escolhem lugar. A FASTER protege-os.",
    "u.home":"Casas","u.office":"Escritórios","u.shop":"Mercearias","u.rest":"Restaurantes","u.school":"Escolas","u.hosp":"Hospitais","u.more":"E outros ambientes sob ameaça",
    "gel.sub":"Gel para matar baratas · Seringa de 10 gramas",
    "gel.lead":"Rápida, silenciosa, poderosa, limpa e simples de usar.",
    "t.fast":"Rápida","t.quiet":"Silenciosa","t.strong":"Poderoso","t.clean":"Limpo","t.easy":"Simples de usar",
    "gel.days":"DIAS","gel.daysnote":"Prazo apresentado no vídeo oficial. Texto a validar.",
    "gel.advt":"Vantagens (conforme a embalagem)",
    "adv.1":"Prático e confiável no controlo de pragas de baratas","adv.2":"Fácil de manusear e aplicar","adv.3":"Uso no interior ou exterior da infraestrutura","adv.4":"Altamente atrativo para baratas","adv.5":"Matriz de isco de alto desempenho","adv.6":"Não precisa de altas despesas com fumigação","adv.7":"Não é necessário remover utensílios de cozinha nem paralisar qualquer atividade",
    "gel.facts":"Substância ativa: Fipronil 10 g/kg · Ação rápida · Mantenha fora do alcance das crianças",
    "gel.draft":"Informação retirada da embalagem e do vídeo oficial. A confirmar com a documentação do produto.",
    "videos.kicker":"Aprenda","videos.title":"Vídeos","videos.sub":"Veja o vídeo oficial e aprenda a usar o produto.","videos.soon":"Vídeo em breve","videos.pt":"Em português",
    "cat.all":"Todos","cat.use":"Como usar","cat.product":"O produto","cat.prevent":"Prevenção","cat.faq":"Perguntas","cat.promo":"Promocionais",
    "where.kicker":"Compre","where.title":"Onde encontrar","where.sub":"Pesquise por província ou cidade.",
    "where.prov":"Província","where.city":"Cidade","where.all":"Todas as províncias","where.map":"Mapa em breve",
    "where.empty":"Ainda não há pontos de venda listados. Contacte-nos para saber onde comprar.","where.cta":"Falar connosco",
    "where.disc":"Confirme a disponibilidade diretamente com o estabelecimento.",
    "where.nt":"Ainda não disponível na África do Sul","where.np":"Estamos a preparar esta funcionalidade. Entretanto, fale connosco.",
    "partner.kicker":"Parcerias","partner.title":"Seja nosso parceiro","partner.lead":"Comerciantes, distribuidores e empresas: venda a FASTER na sua região.",
    "partner.b1":"Marca com identidade forte","partner.b2":"Apoio comercial e material de divulgação","partner.b3":"Vídeos educativos para formar a sua equipa",
    "pf.company":"Empresa","pf.name":"Pessoa de contacto","pf.email":"Email","pf.phone":"Telefone","pf.type":"Tipo de parceria","pf.t1":"Distribuidor","pf.t2":"Retalhista","pf.t3":"Revendedor","pf.city":"Cidade / Província","pf.send":"Enviar candidatura",
    "band.t1":"Não percas tempo.","band.t2":"Livra-te de vez das visitas indesejadas.","band.cta":"Falar connosco",
    "contact.kicker":"Contactos","contact.title":"Fale connosco","contact.sub":"Respondemos o mais depressa possível.","contact.wa":"Falar no WhatsApp","contact.soon":"Contactos deste mercado em preparação.",
    "form.name":"Nome","form.email":"Email","form.msg":"Mensagem","form.send":"Enviar mensagem",
    "form.ok":"Obrigado! A mensagem foi preparada.","form.err":"Preencha os campos obrigatórios com um email válido.","form.err2":"Preencha todos os campos.","form.none":"O envio ainda não está configurado para este mercado. Use os telefones indicados.",
    "footer.rights":"Todos os direitos reservados.","footer.region":"Mercado","badge":"Mercado",
    "sug.to":"Parece que está em {c}. Ver o site para {c}?","sug.yes":"Sim","sug.no":"Manter"
  },
  en: {
    "order.kicker":"Quick order","order.title":"Place your order","order.sub":"Fill in your details and the order message is sent over WhatsApp so we can confirm with you.","order.note":"No online payment at this stage. Orders are confirmed directly with the team.","order.phone":"Phone","order.qty":"Quantity","order.place":"Delivery location","order.send":"Send order","order.none":"WhatsApp is not yet set up for this market. Please use the contacts shown.","order.msg":"FASTER order",
    "nav.home":"Home","nav.about":"About FASTER","nav.gel":"GEL FASTER","nav.videos":"Videos","nav.where":"Where to Buy","nav.partner":"Become a partner","nav.contact":"Contact","nav.buy":"Buy Now",
    "hero.l1":"Cockroaches?","hero.l2":"Leave it to",
    "hero.p1":"We protect your spaces","hero.p2":"We eliminate cockroaches","hero.p3":"More protection, more peace of mind","hero.cta":"Discover the product",
    "about.kicker":"About FASTER","about.title":"A brand made to be the first choice.",
    "about.p1":"FASTER is a brand of cockroach-control solutions.",
    "about.p2":"We want to be a recognisable, professional and approachable brand for families, businesses, shops, distributors and resellers.",
    "about.quote":"They run, but they can't escape.",
    "about.m":"Mission","about.mp":"To be defined with the FASTER team.","about.v":"Vision","about.vp":"To be defined with the FASTER team.","about.val":"Values","about.valp":"To be defined with the FASTER team.",
    "draft":"Draft copy, to be validated.",
    "uses.kicker":"Where to use","uses.title":"Spaces under threat","uses.sub":"Cockroaches don't pick their spot. FASTER protects them all.",
    "u.home":"Homes","u.office":"Offices","u.shop":"Grocery shops","u.rest":"Restaurants","u.school":"Schools","u.hosp":"Hospitals","u.more":"And other spaces under threat",
    "gel.sub":"Cockroach killer gel · 10 gram syringe",
    "gel.lead":"Fast, quiet, powerful, clean and easy to use.",
    "t.fast":"Fast","t.quiet":"Quiet","t.strong":"Powerful","t.clean":"Clean","t.easy":"Easy to use",
    "gel.days":"DAYS","gel.daysnote":"Timeframe shown in the official video. Wording to be validated.",
    "gel.advt":"Advantages (as printed on the pack)",
    "adv.1":"Reliable cockroach control","adv.2":"Easy to handle and apply","adv.3":"Indoor and outdoor use","adv.4":"Highly attractive to cockroaches","adv.5":"High-performing bait matrix","adv.6":"No more high fumigation bills","adv.7":"No need to remove kitchen utensils or stop any activity",
    "gel.facts":"Active substance: Fipronil 10 g/kg · Fast action · Keep out of reach of children",
    "gel.draft":"Information taken from the pack and the official video. To be confirmed against the product documentation.",
    "videos.kicker":"Learn","videos.title":"Videos","videos.sub":"Watch the official video and learn how to use the product.","videos.soon":"Video coming soon","videos.pt":"In Portuguese",
    "cat.all":"All","cat.use":"How to use","cat.product":"The product","cat.prevent":"Prevention","cat.faq":"FAQ","cat.promo":"Promotional",
    "where.kicker":"Buy","where.title":"Where to buy","where.sub":"Search by province or city.",
    "where.prov":"Province","where.city":"City","where.all":"All provinces","where.map":"Map coming soon",
    "where.empty":"No stockists listed yet. Get in touch to find out where to buy.","where.cta":"Contact us",
    "where.disc":"Please confirm availability directly with the store.",
    "where.nt":"Not yet available in South Africa","where.np":"We are preparing this feature. In the meantime, get in touch.",
    "partner.kicker":"Partnerships","partner.title":"Become a partner","partner.lead":"Retailers, distributors and businesses: sell FASTER in your region.",
    "partner.b1":"A brand with a strong identity","partner.b2":"Sales support and promotional material","partner.b3":"Educational videos to train your team",
    "pf.company":"Company","pf.name":"Contact person","pf.email":"Email","pf.phone":"Phone","pf.type":"Partnership type","pf.t1":"Distributor","pf.t2":"Retailer","pf.t3":"Reseller","pf.city":"City / Province","pf.send":"Send application",
    "band.t1":"Don't waste time.","band.t2":"Get rid of unwanted visitors for good.","band.cta":"Contact us",
    "contact.kicker":"Contact","contact.title":"Get in touch","contact.sub":"We reply as soon as we can.","contact.wa":"Chat on WhatsApp","contact.soon":"Contact details for this market are being prepared.",
    "form.name":"Name","form.email":"Email","form.msg":"Message","form.send":"Send message",
    "form.ok":"Thank you! Your message has been prepared.","form.err":"Please fill the required fields with a valid email.","form.err2":"Please fill in all fields.","form.none":"Sending is not yet set up for this market. Please use the phone numbers shown.",
    "footer.rights":"All rights reserved.","footer.region":"Market","badge":"Market",
    "sug.to":"It looks like you are in {c}. View the {c} site?","sug.yes":"Yes","sug.no":"Stay"
  }
};
