import type { JournalArticle } from "./types";
import paysageEpilobes from "@/assets/landscape-fireweed.webp";
import caisseSolBrule from "@/assets/morels/caisse-recolte-morilles-sol-brule.webp";
import caisseVerte from "@/assets/morels/caisse-verte-morilles-fraiches.webp";
import morillesDorees from "@/assets/morels/morels-group-golden.webp";

// Recherche du 2026-12-17. Chaque chiffre vient d'une des sources listées en bas, lue ce jour-là.
// Les prix payés aux cueilleurs sont toujours datés ; les pages CBC consultées ne portent pas de date visible, ce qui est dit dans le texte.
const article: JournalArticle = {
  slug: "histoire-cueillette-commerciale-morilles-de-feu",
  theme: "histoire",
  metaTitle: "Histoire de la cueillette des morilles de feu",
  metaDescription:
    "Comment les morilles de feu sont devenues un commerce en Alaska, au Yukon et dans les Territoires du Nord-Ouest : feux, camps, séchage, règles.",
  h1: "Comment est née la cueillette commerciale des morilles de feu en Amérique du Nord ?",
  lead:
    "Elle est née après de grands incendies, au début des années 1990 : en Alaska en 1991, puis au Yukon dès 1992. Chaque gros feu a ensuite attiré une nouvelle vague de cueilleurs et d'acheteurs, jusqu'aux Territoires du Nord-Ouest en 2015. J'ai cueilli trois saisons, de 2022 à 2024, en Colombie-Britannique et au Yukon. Je n'ai pas connu les premières ruées. J'ai lu ce que les gouvernements et les journalistes en ont écrit, et je vous le raconte ici.",
  cover: {
    src: paysageEpilobes,
    width: 1200,
    height: 674,
    alt: "Épilobes en fleurs roses au pied de troncs brûlés, au bord d'un lac, sous un ciel bleu",
    caption: "Un ancien brûlis qui repart. Photo : Valérian Vilane.",
  },
  datePublished: "2026-12-19",
  dateModified: "2026-12-19",
  keywords: [
    "histoire cueillette morilles",
    "morilles de feu Canada",
    "cueillette commerciale morilles",
    "ruée vers les morilles",
    "morilles Yukon Alaska",
  ],
  related: ["/guide-morilles-de-feu", "/morille-de-feu-ou-morille-de-culture", "/valerian-vilane"],
  sections: [
    {
      id: "debuts",
      h2: "Quand a commencé la cueillette commerciale ?",
      answer:
        "Au début des années 1990. Un feu de 1990 près de Tok, en Alaska, a attiré les premiers acheteurs en 1991. Au Yukon, un rapport officiel date la première récolte enregistrée de 1992.",
      blocks: [
        {
          type: "p",
          text:
            "L'Alaska a connu la première ruée. Le Service des forêts des États-Unis résume l'épisode ainsi : le feu de Tok River, 90 000 acres en 1990, « a mené à la première et, à ce jour, seule grande arrivée de cueilleurs commerciaux en Alaska » (le rapport date de 2005). Neuf acheteurs ont acheté plus de 300 000 livres de morilles. Jusqu'à 150 personnes ont cueilli. Un groupe de 30 a campé 60 jours le long de deux rivières.",
        },
        {
          type: "p",
          text:
            "Au Yukon, le rapport de 1996 est plus discret : « 1992 est la première récolte enregistrée ». Il parle d'une activité sans règles, qui s'installe vite. Le mot « enregistrée » compte : il dit seulement que 1992 est la première année où quelqu'un l'a noté.",
        },
      ],
    },
    {
      id: "ruees",
      h2: "Qu'est-ce qui déclenche une ruée ?",
      answer:
        "Toujours un très grand feu l'été précédent. Le Yukon l'a vu en 1995, puis en 2004. Les Territoires du Nord-Ouest l'ont vu en 2015, après les feux de 2014.",
      blocks: [
        {
          type: "p",
          text:
            "En 1995, le Yukon compte 48 feux. Les trois plus grands, autour de Carmacks, dépassent chacun 50 000 hectares. Le rapport de 1996 estime que 300 à 500 personnes ont cueilli cette année-là, et en attend 800 à 1 000 l'année suivante.",
        },
        {
          type: "p",
          text:
            "Dix ans plus tard, un reporter de The Walrus raconte l'été 2005 près de Dawson. Il relie la ruée aux feux de 2004, qui ont brûlé 17 000 kilomètres carrés de forêt boréale. Il décrit des plaques d'immatriculation venues de quatre provinces et des équipes déposées en hélicoptère sur les brûlis éloignés.",
        },
        {
          type: "p",
          text:
            "En 2015, c'est le tour des Territoires du Nord-Ouest. Au printemps, la presse annonce une récolte record. Le magazine Smithsonian relaie une prévision pouvant aller jusqu'à 100 millions de dollars. La réalité a été plus modeste. Le gouvernement territorial compte, pour sa seule région des Esclaves du Nord, entre 280 000 et 300 000 livres de morilles fraîches. Un autre rapport officiel chiffre la récolte à 40 000 livres de morilles séchées, pour une valeur moyenne de 15 millions de dollars. Ces deux totaux ne se recoupent pas parfaitement. Les estimations restent des estimations.",
        },
      ],
      image: {
        src: morillesDorees,
        width: 600,
        height: 338,
        alt: "Morilles dorées sur un sol d'aiguilles de pin, devant une forêt claire",
        caption: "Des morilles dans les aiguilles, sur un brûlis. Photo : Valérian Vilane.",
      },
    },
    {
      id: "camps",
      h2: "À quoi ressemblait un camp de cueilleurs ?",
      answer:
        "À un village qui apparaît en bord de route pour quelques semaines : tentes, camionnettes, acheteurs installés jusque tard dans la nuit, et des séchoirs improvisés.",
      blocks: [
        {
          type: "p",
          text:
            "Un reportage de CBC North, dont la page consultée ne porte pas de date, décrit des camps de fortune le long de la route Robert Campbell, au Yukon. Une acheteuse y explique qu'elle achète « jusqu'à trois heures du matin », quelques milliers de livres par nuit. Un cueilleur tchèque et un autre venu de Vancouver y estiment leurs journées à 400 et 500 dollars. Les morilles partent en camion jusqu'à Whitehorse, puis en avion vers Vancouver.",
        },
        {
          type: "p",
          text:
            "Tout n'était pas rose. Plus récemment, une cueilleuse de longue date installée à Mayo, au Yukon, a résumé la situation à CBC : « c'est un peu comme le Far West ». Elle décrit des acheteurs venus d'ailleurs qui recrutent sur les brûlis, et des cueilleurs surmenés et mal payés dans leurs camps. Un autre cueilleur et elle regrettent les déchets laissés quand les camps repartent. Les premiers camps d'Alaska, en 1991, avaient déjà laissé des seaux abandonnés et de l'érosion due aux quads. Un campement de cueilleurs reste un lieu de travail dur, loin de tout.",
        },
      ],
      image: {
        src: caisseSolBrule,
        width: 600,
        height: 338,
        alt: "Bac blanc rempli de morilles fraîches, posé sur un sol noirci",
        caption: "Une récolte fraîche, posée sur le sol noirci du brûlis. Photo : Valérian Vilane.",
      },
    },
    {
      id: "sechage",
      h2: "Pourquoi sécher les morilles sur place ?",
      answer:
        "Parce qu'une morille fraîche se garde mal et pèse lourd. Une fois séchée, elle est dix fois plus légère et se transporte sans peine.",
      blocks: [
        {
          type: "p",
          text:
            "Le rapport yukonnais de 1996 décrit les méthodes de l'époque : claies au soleil, poêles à bois dans des cabanes ou des tentes, brûleurs au propane avec ventilateurs. Les séchoirs à bois fonctionnaient souvent avec un ventilateur branché sur une génératrice. Le séchage prenait au plus deux jours, selon la météo. Le même rapport donne un rapport de poids d'environ dix pour un. Le gouvernement des Territoires du Nord-Ouest l'écrit de la même façon en 2015 : il faut environ 10 livres de morilles fraîches pour une livre de séchées.",
        },
        {
          type: "p",
          text:
            "Les Territoires du Nord-Ouest précisent aussi que les morilles fraîches peuvent se vendre sur place si des acheteurs sont présents, et que les séchées se vendent plus cher à des magasins spécialisés et à des restaurants. C'est la logique que je connais : le réseau de cueilleurs avec lequel je travaille sèche sur place, au plus près du brûlis.",
        },
      ],
      image: {
        src: caisseVerte,
        width: 600,
        height: 338,
        alt: "Caisse verte remplie de morilles fraîches, vue de dessus",
        caption: "Des morilles fraîches avant le séchage. Photo : Valérian Vilane.",
      },
    },
    {
      id: "prix",
      h2: "Combien les cueilleurs étaient-ils payés ?",
      answer:
        "Cela varie beaucoup d'une saison à l'autre. Les chiffres publiés vont, selon l'année, de quelques dollars à une douzaine de dollars la livre de morilles fraîches.",
      blocks: [
        {
          type: "p",
          text:
            "Voici ce que j'ai pu lire. Chaque chiffre est celui d'un lieu et d'une année, jamais une moyenne :",
        },
        {
          type: "ul",
          items: [
            "**Alaska, 1991** : 2 à 3 dollars la livre de morilles fraîches (note interne de décembre 1991, citée par le Service des forêts des États-Unis).",
            "**Yukon, 1995** : environ 4 dollars canadiens la livre fraîche, 40 à 60 dollars canadiens la livre séchée (rapport yukonnais de 1996).",
            "**Yukon, 2005** : 6 dollars la livre fraîche, puis un prix tombé à 4 dollars la livre pendant l'été (The Walrus).",
            "**Territoires du Nord-Ouest, 2015** : 6 à 7 dollars la livre fraîche selon le gouvernement territorial, 7 dollars selon CBC, contre 10 à 14 dollars en 2014.",
          ],
        },
        {
          type: "p",
          text:
            "Le prix dépend de l'offre. Quand un grand feu fait sortir beaucoup de morilles et beaucoup de cueilleurs, il baisse. En 2015, des cueilleurs ont dit leur déception à CBC. Je ne sais pas ce qu'il en est des cueilleurs aujourd'hui : je n'ai trouvé aucune série de prix publique et complète.",
        },
      ],
    },
    {
      id: "regles",
      h2: "Qui encadre cette cueillette ?",
      answer:
        "Chaque territoire a ses règles, et elles sont légères. Le Yukon demande un permis pour cueillir à titre commercial. Les Territoires du Nord-Ouest exigent une licence d'entreprise. La Colombie-Britannique n'a pas de cadre dédié.",
      blocks: [
        {
          type: "p",
          text:
            "Au Yukon, il faut un permis de ressources forestières pour la récolte commerciale de morilles. La cueillette pour soi n'en demande pas. Selon CBC, les demandes passaient par un bureau local depuis 2011 ; une année récente, le gouvernement les a mises en ligne. Les acheteurs, eux, n'ont aucune règle propre, à la connaissance du responsable des contrôles interrogé par CBC.",
        },
        {
          type: "p",
          text:
            "Aux Territoires du Nord-Ouest, la cueillette pour soi se fait sans permis sur les terres publiques. Une licence d'entreprise est exigée pour toute récolte commerciale, et la récolte est interdite dans les parcs nationaux. En Colombie-Britannique, le gouvernement écrit qu'il « n'a actuellement aucun cadre réglementaire » pour la cueillette, la vente ou l'achat de champignons sauvages. Il faut toutefois une permission sur les terres privées et sur les réserves des Premières Nations.",
        },
        {
          type: "p",
          text:
            "Les Premières Nations posent aussi leurs conditions. À Carmacks, la Première Nation de Little Salmon Carmacks a indiqué à CBC que, pour l'instant, seuls les citoyens tutchone du Nord pouvaient récolter sur ses terres. Le même reportage ne porte pas de date.",
        },
      ],
    },
    {
      id: "aujourdhui",
      h2: "Qu'est-ce que cette histoire change pour la morille que vous achetez ?",
      answer:
        "Elle explique pourquoi l'offre varie d'une année à l'autre. Elle suit les incendies, pas un calendrier : certaines saisons sont abondantes, d'autres presque vides.",
      blocks: [
        {
          type: "p",
          text:
            "Depuis trente ans, la cueillette suit le feu. Aucun producteur ne choisit son terrain, aucune récolte ne se planifie. On part sur un brûlis, et la forêt répond ou non. Pour comparer avec une morille de serre, lisez la [différence entre morille de feu et morille de culture](/morille-de-feu-ou-morille-de-culture). Pour l'ensemble du sujet, le [guide de la morille de feu](/guide-morilles-de-feu) fait le tour de la question.",
        },
        {
          type: "p",
          text:
            "Ce que je retiens de ces archives, c'est la continuité. Des premiers camps de 1991 aux reportages récents, le schéma reste le même : un feu, des cueilleurs, un séchage au plus près de la forêt.",
        },
      ],
    },
  ],
  sources: [
    {
      label:
        "Wurtz T. L., Wiita A. L., Weber N. S., Pilz D. « Harvesting morels after wildfire in Alaska ». USDA Forest Service, note de recherche PNW-RN-546, 2005.",
      url: "https://www.fs.usda.gov/pnw/pubs/pnw_rn546.pdf",
    },
    {
      label: "Gouvernement du Yukon. « Overview of the Yukon morel mushroom industry », 1996.",
      url: "https://emrlibrary.gov.yk.ca/emrlibrary/EcDev/overview-of-the-yukon-morel-mushroom-industry-1996.pdf",
    },
    {
      label: "Gouvernement du Yukon. Brochure sur la récolte commerciale de morilles (juin 2014).",
      url: "https://emrlibrary.gov.yk.ca/emrlibrary/forestry/morel-brochure-june2014.pdf",
    },
    {
      label: "Millman L. « Mush Rush ». The Walrus, avril 2006 (été 2005, Yukon).",
      url: "https://thewalrus.ca/?p=33462",
    },
    {
      label: "Smithsonian Magazine. « Will 2015 be the best mushroom year ever? », 16 mars 2015.",
      url: "https://www.smithsonianmag.com/smart-news/will-2015-be-best-mushroom-year-ever-180954575/",
    },
    {
      label: "Gouvernement des Territoires du Nord-Ouest. « Recap of the morel mushroom harvesting season », 25 septembre 2015.",
      url: "https://www.gov.nt.ca/fr/node/8033",
    },
    {
      label: "Gouvernement des Territoires du Nord-Ouest. « Morel mushroom report outlines local economic benefits » (saison 2015).",
      url: "https://www.iti.gov.nt.ca/en/newsroom/morel-mushroom-report-outlines-local-economic-benefits",
    },
    {
      label: "Gouvernement des Territoires du Nord-Ouest. « Morel harvesting » (permis et licence).",
      url: "https://www.iti.gov.nt.ca/en/morel-harvesting",
    },
    {
      label: "Gouvernement de la Colombie-Britannique. « Mushroom picking » (terres de la Couronne).",
      url: "https://www2.gov.bc.ca/gov/content/industry/crown-land-water/crown-land/crown-land-uses/mushroom-picking",
    },
    {
      label: "CBC North. « Morel mushroom rush draws harvesters to Yukon » (page non datée).",
      url: "https://amp.cbc.ca/lite/story/1.2672848",
    },
    {
      label: "CBC North. « N.W.T. morel pickers disappointed by season's low prices » (saison 2015, page non datée).",
      url: "https://amp.cbc.ca/lite/story/1.3119903",
    },
    {
      label: "CBC North. « 'Like the old Wild West': Yukon's commercial morel harvest needs more rules, some pickers say » (page non datée).",
      url: "https://amp.cbc.ca/news/canada/north/yukon-morel-mushroom-harvest-regulations-1.7210006",
    },
  ],
};

export default article;
