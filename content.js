/* =====================================================================
   CONTEÚDO DO SITE — edita só este ficheiro para acrescentar coisas.
   Cada lista começa vazia; copia o exemplo comentado, tira o "//"
   e preenche. Imagens: põe-nas na pasta img/ e escreve o caminho.
   Cada item aparece como uma "caixa" que sobe quando se faz scroll.
   ===================================================================== */

window.SITE = {
  name: "Diogo Moreira",
  email: "diogo.mrm@hotmail.com",
  links: [
    { label: "LinkedIn", url: "https://www.linkedin.com/in/diogomrmoreira/" },
    { label: "Goodreads", url: "https://www.goodreads.com/user/show/15679137-diogo-moreira" },
    // { label: "Instagram", url: "https://www.instagram.com/..." },
    // { label: "Letterboxd", url: "https://letterboxd.com/..." },
  ],

  /* ---------- Articles / Blog / Reviews ----------
     type: "Article" | "Review" | "Blog"                                  */
  articles: [
    {
      title: "A Era dos Muros",
      type: "Article",
      date: "2020-10",
      subject: "Revista Portuguesa de Ciência Política, nº 13",
      url: "https://www.researchgate.net/scientific-contributions/Diogo-Moreira-2184367765",
    },
    {
      title: "A Escalada de Erdoğan ao Poder Absoluto na Turquia",
      type: "Article",
      date: "2020-07",
      subject: "Observatório Político · Working Paper 94",
      url: "https://observatoriopolitico.pt/wp-content/uploads/2020/07/WP_94_DM.pdf",
    },
    // {
    //   title: "Título do texto",
    //   type: "Review",
    //   date: "2026-11-20",
    //   subject: "Filme / peça / álbum / livro de que fala (opcional)",
    //   excerpt: "Uma ou duas frases para abrir o apetite.",
    //   url: "https://...",            // link para o texto completo
    //   image: "img/articles/capa.jpg" // opcional
    // },
  ],

  /* ---------- Performance ---------- */
  performances: [
    {
      title: "Desconstruções — LAB. 2026",
      role: "Performer, co-creator & communication",
      venue: "Estúdio ACCCA, Lisbon",
      date: "4 July 2026",
      description: "A choreographic lab directed by Sofia Silva. It starts from a movement taken from a class exercise: once every body has taken it in, the group transforms and deconstructs it, so that what was once the same for everyone becomes personal to each one.",
      image: "img/performance/lab-2026.jpg",
      url: "https://sofiasilva.org/lab-2026/",
    },
    // {
    //   title: "Nome da peça / performance",
    //   role: "Intérprete",
    //   venue: "Estúdios ACCCA, Lisboa",
    //   date: "2026",
    //   description: "Uma frase sobre o trabalho.",
    //   image: "img/performance/foto.jpg",
    //   url: "https://..."             // opcional (vídeo, programa, etc.)
    // },
  ],

  /* ---------- Books collection ----------
     reading = a ler agora · read = já li · favorites = favoritos     */
  books: {
    reading: [
      // { title: "Título", author: "Autor", cover: "img/books/x.jpg", note: "opcional" },
    ],
    read: [
      // { title: "Título", author: "Autor", year: 2026, note: "Uma linha sobre o livro" },
    ],
    favorites: [
      // { title: "Título", author: "Autor" },
    ],
  },

  /* ---------- Comms portfolio ----------
     Cada projeto tem uma caixa na página do portfolio e uma página própria.
     year: opcional — se puseres, aparece ao lado do nome.
     blocks: as partes da página do projeto (texto + imagens + links).    */
  portfolio: {
    intro: "Several years of communication strategy, social media, copywriting and brand work — for social innovation, sustainability, beauty and cosmetics, insurance, finance and health.",
    chapters: [
      { id: "creative", label: "Creative strategy", text: "Projects where I was the brand’s creative manager — from socials to newsletters and content — making every message more purposeful and aligned." },
      { id: "copy", label: "Copywriting & strategic comms", text: "Writing that grabs attention, builds trust and gets people to act." },
      { id: "other", label: "Other projects", text: "Volunteer, pro bono and study projects." },
    ],
    projects: [
      {
        id: "equal-food", chapter: "creative", client: "Equal Food", year: "",
        role: "Copywriting & content manager",
        tags: ["Creative strategy", "Social media", "E-mail", "SEO"],
        cover: "img/work/ef-ads.jpg",
        lead: "Equal Food fights food waste by (re)using (im)perfect fruit and vegetables, with a B2C and B2B business model.",
        blocks: [
          { title: "The role",
            text: "As copywriter and content manager I developed the brand’s strategic rationale and creative strategy: social media management, website content, ad copy, and the creation and implementation of e-mail marketing campaigns — always side by side with the design team, so every campaign message stayed consistent." },
          { title: "Social media copy",
            text: "The creative strategy rests on three themes — financial savings, healthy living and sustainability. The copy aims to be relatable and engaging, to inform, to come with CTAs that drive sales, and to use emojis that bring lightness while grabbing attention.",
            images: ["img/work/ef-phone-casca.jpg", "img/work/ef-phone-imperfeicoes.jpg"],
            links: [
              { label: "Alimentos Não Compatíveis", url: "https://www.instagram.com/p/CoDbm8IIPcO/" },
              { label: "Comer Com Casca?", url: "https://www.instagram.com/p/Co27gHGLwII/" },
              { label: "Combatemos Juntos a Inflação", url: "https://www.instagram.com/p/Cm7HnBDvIgc/" },
              { label: "O Desperdício É Para Nabos", url: "https://www.instagram.com/p/CktlCMtrYAk/" },
              { label: "Qual O Melhor Cabaz Para Ti?", url: "https://www.instagram.com/p/CqQn4KDIYPl/" },
            ] },
          { title: "Blog",
            text: "Articles on saving money, eating well and the food industry — written to inform and to rank.",
            images: ["img/work/ef-blog.jpg"],
            links: [
              { label: "7 dicas de poupança", url: "https://www.equalfood.co/blogs/news-1/7-dicas-de-poupanca" },
              { label: "1 dica saudável de cada vez para 2023", url: "https://www.equalfood.co/blogs/news-1/1-dica-saudavel-de-cada-vez-para-2023" },
              { label: "A boneca russa da indústria alimentar", url: "https://www.equalfood.co/blogs/news-1/a-boneca-russa-da-industria-alimentar" },
              { label: "Receitas saudáveis", url: "https://www.equalfood.co/blogs/news/receitas-saudaveis" },
              { label: "Poupança… quando todos os preços sobem!", url: "https://www.equalfood.co/blogs/news-1/poupanca-quando-todos-os-precos-sobem-ha-a-oportunidade-de-poupares-44-numa-das-tuas-maiores-despesas" },
              { label: "Mirtilos — os reis antioxidantes", url: "https://www.equalfood.co/pages/mirtilos" },
              { label: "Plásticos — uma nova fatia na roda dos alimentos?", url: "https://www.equalfood.co/blogs/news-1?page=3" },
            ] },
          { title: "E-mail marketing",
            text: "General and segmented campaigns to inform customers and subscribers — and to sell.",
            stats: [{ n: "+15%", t: "conversions from promotional e-mail" }, { n: "300+", t: "new customers via e-mail in 3 months" }],
            images: ["img/work/ef-email.jpg"],
            links: [
              { label: "Feliz Ano Novo", url: "https://mailchi.mp/equalfood/salva-estas-frutas-e-legumes-6021491" },
              { label: "Campanha segmentada de reativação 2023", url: "https://mailchi.mp/equalfood/esta-o-ano-de-escolhas-saudveis" },
            ] },
          { title: "Website",
            text: "A content strategy built on SEO basics: the homepage (competitive prices + value propositions), product pages, localisation pages, and blog content in line with the themes explored.",
            stats: [{ n: "+90%", t: "organic keywords ranked in 9 months" }, { n: "+160%", t: "organic traffic in 9 months" }],
            links: [
              { label: "Homepage", url: "https://www.equalfood.co/" },
              { label: "Product page", url: "https://www.equalfood.co/collections/shop/products/cabaz-de-frutas-e-legumes-padrao" },
              { label: "Localisation page", url: "https://www.equalfood.co/pages/entrega-de-frutas-e-legumes-ao-domicilio-em-setubal" },
            ] },
          { title: "Ad copy", images: ["img/work/ef-ads.jpg"] },
        ],
      },
      {
        id: "42-portugal", chapter: "creative", client: "42 Portugal", year: "",
        role: "Marketing & communication",
        tags: ["Social media", "Content creation", "Newsletter", "LinkedIn"],
        cover: "img/work/42-phones.jpg",
        lead: "42 is a disruptive programming school: no teachers, no classes, no timetables, no prerequisites. Students learn from each other through projects — it’s free, and it guarantees employability within six months of finishing the course.",
        blocks: [
          { title: "The role",
            text: "As part of the Marketing and Communications team I managed the social media accounts (mainly Instagram and LinkedIn), website content, e-mail marketing campaigns and event promotion." },
          { title: "Social media & content creation",
            text: "Much of the job was creating content that would attract more candidates. That meant making it as human as possible — talking to students and sharing their experiences — while following trends and keeping the strategy right for the audience.",
            images: ["img/work/42-phones.jpg", "img/work/42-phone.jpg"] },
          { title: "Newsletter",
            text: "A newsletter was key to growing the community: attracting candidates, building trust, retaining partners and sending traffic to the website and socials. I created a monthly newsletter that brought the school community together and nurtured leads who might sponsor the institution — plus several segmented campaigns.",
            images: ["img/work/42-newsletter.jpg"] },
          { title: "LinkedIn strategy",
            text: "As a non-profit, 42 depends on donations and sponsorship. LinkedIn was used to build awareness in the corporate world, support partners’ initiatives and network (B2B) with potential new sponsors.",
            images: ["img/work/42-linkedin.jpg"] },
        ],
      },
      {
        id: "gigantic", chapter: "copy", client: "Gigantic Digital Growth", year: "",
        role: "Copywriter (freelance)",
        tags: ["Ad copy", "Website content", "Rebranding"],
        cover: "img/work/gig-cover.jpg",
        lead: "Gigantic grows its clients’ businesses through digital channels — business intelligence, paid media and CRM, with a team specialised in inbound marketing and content.",
        blocks: [
          { title: "The role",
            text: "I wrote ad copy (Meta, Google and LinkedIn), website content, articles and copy for rebranding projects — always together with the design, paid media and SEO teams, so campaign messages stayed consistent and efficient." },
          { title: "Pluxee", images: ["img/work/pluxee.jpg"] },
          { title: "Malo Clinic", images: ["img/work/malo.jpg"] },
          { title: "Benamôr 1925", images: ["img/work/benamor.jpg"] },
          { title: "Dream Guincho", images: ["img/work/dream.jpg"] },
        ],
      },
      {
        id: "gota-dagua", chapter: "copy", client: "Gota D’Água", year: "",
        role: "Copywriter (freelance)",
        tags: ["Content writing", "SEO"],
        cover: "img/work/gota.jpg",
        lead: "Articles written for Gota D’Água, a surf school and surf camp.",
        blocks: [
          { title: "Articles", images: ["img/work/gota.jpg"],
            links: [
              { label: "The 5 best surf workouts to improve your surfing skills", url: "https://gotadaguasurf.com/the-5-best-surf-workouts-to-improve-your-surfing-skills/" },
              { label: "Why Portugal is the best place in Europe for a surf camp", url: "https://gotadaguasurf.com/portugal-best-place-surf-camp/" },
            ] },
        ],
      },
      {
        id: "volkswagen", chapter: "copy", client: "Volkswagen Group Services", year: "",
        role: "Communication management",
        tags: ["Strategic comms", "Change management", "Content"],
        cover: "img/work/vw-booklet.jpg",
        lead: "Volkswagen Group Services is part of the Volkswagen Group and supports all of its companies worldwide.",
        blocks: [
          { title: "The role",
            text: "As Communication Manager I bring strategic communication expertise to every level of the organisation, making sure messages align with the company’s values and goals — from communication strategies to content. I also play a key role in change management, supporting leaders and teams through transitions and transformation." },
          { title: "Lisbon’s Guide Book", text: "A visitor’s guide for teams travelling to Lisbon.", images: ["img/work/vw-booklet.jpg"] },
          { title: "A cartoon", text: "An alternative storytelling medium to communicate a new project.", images: ["img/work/vw-cartoon.jpg"] },
        ],
      },
      {
        id: "estudio-aberto", chapter: "other", client: "Estúdio Aberto", year: "",
        role: "Social media (volunteer)",
        tags: ["Dance", "Social media"],
        cover: "img/work/accca.jpg",
        lead: "Open Studio by choreographer Sofia Silva at Estúdios ACCCA, Bairro Alto, Lisbon.",
        blocks: [
          { title: "The project",
            text: "As part of my contemporary dance classes at ACCCA, taught by Sofia Silva, I volunteered to promote the Open Studio project on social media.",
            images: ["img/work/accca.jpg"] },
        ],
      },
      {
        id: "culturama", chapter: "other", client: "Culturama", year: "",
        role: "UX/UI course project, NOVA FCSH",
        tags: ["UX/UI", "Performing arts", "App prototype"],
        cover: "img/work/culturama.jpg",
        lead: "A mobile app prototype that rethinks how audiences engage with the performing arts — theatre, dance, stand-up and performance art.",
        blocks: [
          { title: "The idea",
            text: "An up-to-date library of events (based on sources such as Agenda Cultural de Lisboa), venue accessibility information, and space for users to curate their own experience: save favourites, organise a cultural calendar and keep a journal of attended events.",
            images: ["img/work/culturama.jpg"] },
          { title: "Social & playful",
            text: "See which shows friends are going to, invite others, and suggest unlisted events (peer-reviewed before they go live). Users earn points and unlock ticket discounts." },
          { title: "More than tickets",
            text: "A recommendation tool suggests films, books, documentaries and exhibitions based on topics the user picks — racism, gender rights, queer rights, political movements — for a more socially aware and engaged cultural life." },
        ],
      },
    ],
    testimonials: [
      { name: "Rita Bertrand Franco", role: "Marketing & Communication, 42 Portugal",
        quote: "Diogo is one of those people who makes a positive impact from day one. […] He is extremely competent, organized, and consistently solution-oriented. There is always a confident “let’s make it happen” attitude from him. […] On top of that, Diogo is incredibly creative, always bringing fresh and clever ideas that elevate every project we work on." },
      { name: "Tânia Portugal", role: "SEO Manager, Gigantic Digital Growth",
        quote: "Few people have the opportunity to work with such a dedicated, versatile and creative person as Diogo! […] His content has made it possible to increase organic traffic, engagement and online presence in our results. […] I’m sure Diogo won’t let down any project he ever gets involved with!" },
      { name: "Karyna Kozitska", role: "Paid Media Manager, Gigantic Digital Growth",
        quote: "Efficiency and rapid development of skills are the characteristics that come to mind when I think of my work with Diogo. […] I believe that any team that relies on Diogo will certainly be at an advantage. Excellent professional that makes my weeks more motivating!" },
    ],
  },
};
