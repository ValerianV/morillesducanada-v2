import type { JournalArticle } from "./types";

// Recherche du 2026-12-08 : chaque chiffre ci-dessous vient d'une des sources listées en bas.
const article: JournalArticle = {
  slug: "pourquoi-morilles-poussent-apres-incendie",
  theme: "science",
  metaTitle: "Pourquoi les morilles poussent après un incendie",
  metaDescription:
    "Morilles de feu : ce que les études de terrain mesurent, les hypothèses des chercheurs et ce qui reste inexpliqué. Synthèse sourcée.",
  h1: "Pourquoi les morilles poussent-elles après un incendie ? Ce que sait la science, et ce qu'elle ignore",
  lead:
    "Le printemps qui suit un incendie de forêt, certaines espèces de morilles sortent en grand nombre sur le sol brûlé, puis se raréfient dès l'année suivante. Les chercheurs savent décrire où et quand elles apparaissent. Ils ne savent pas encore expliquer pourquoi.",
  datePublished: "2026-12-10",
  dateModified: "2026-12-10",
  keywords: [
    "morille de feu",
    "pourquoi les morilles poussent après un incendie",
    "morilles après incendie",
    "champignons pyrophiles",
    "morilles brûlis",
  ],
  related: ["/guide-morilles-de-feu", "/morille-de-feu-ou-morille-de-culture", "/valerian-vilane"],
  sections: [
    {
      id: "enigme",
      h2: "Sait-on pourquoi les morilles poussent après un feu ?",
      answer:
        "Non, pas avec certitude. En 2016, l'écologue Alina Cansler, coautrice d'une étude de référence sur les morilles de feu, le résumait ainsi : « Nous ne savons pas pourquoi ces espèces fructifient après un feu » ; les théories existantes n'avaient pas été testées scientifiquement.",
      blocks: [
        {
          type: "p",
          text:
            "Le phénomène, lui, est bien documenté. Le guide du Service des forêts des États-Unis consacré aux morilles de l'Ouest américain (Pilz et al., 2007) décrit des espèces qui ne sortent « qu'un an ou deux après les incendies », à côté d'autres qui fructifient chaque année en forêt non brûlée. Le gouvernement des Territoires du Nord-Ouest, au Canada, rappelle de son côté que les morilles se récoltent en grand nombre sur les zones brûlées, surtout la première année après le feu.",
        },
      ],
    },
    {
      id: "terrain",
      h2: "Que mesurent les études de terrain ?",
      answer:
        "Une étude publiée en 2016 dans Forest Ecology and Management a compté les morilles sur 25,6 hectares de forêt brûlée du parc de Yosemite : elles n'apparaissaient que là où le sol avait entièrement ou presque entièrement brûlé, et poussaient groupées.",
      blocks: [
        {
          type: "p",
          text:
            "L'équipe d'Andrew Larson (université du Montana) a travaillé sur une parcelle de recherche brûlée en septembre 2013, lors de la lutte contre le Rim Fire ; plus de 70 % des arbres y avaient péri. En mai 2014, elle a inspecté 1 119 petites placettes réparties régulièrement.",
        },
        {
          type: "ul",
          items: [
            "**595 morilles** trouvées, présentes dans **17,8 %** des placettes, jusqu'à 16 dans une seule placette de 3,14 m².",
            "**Aucune morille** là où moins de la moitié de la surface du sol avait brûlé, et seulement quelques-unes entre 50 et 99 % de surface brûlée.",
            "**Des morilles groupées** : en trouver une rendait probable d'en trouver d'autres dans un rayon de 7 mètres, plus encore dans un rayon de 3 mètres.",
            "Selon les auteurs, les forêts de sapins blancs brûlées de Yosemite pourraient produire plus d'un million de morilles par an en moyenne, une récolte de loisir ne menaçant pas la ressource.",
          ],
        },
        {
          type: "p",
          text:
            "Le calendrier est tout aussi net. D'après Pilz et al., certaines espèces de morilles sortent en abondance le premier printemps ou le premier été après le feu, puis en quantité réduite la deuxième année ; d'autres, liées au brûlis, ne réapparaissent qu'en très faible quantité, voire plus du tout. À l'inverse, une espèce de morille noire ne fructifie sur sol brûlé qu'à partir du deuxième printemps.",
        },
      ],
    },
    {
      id: "hypotheses",
      h2: "Quelles hypothèses avancent les chercheurs ?",
      answer:
        "Plusieurs pistes, sans qu'aucune ne soit démontrée : la mort des arbres, la disparition de la litière, un sol plus chaud, un afflux de minéraux, moins de concurrence, et des formes de survie du champignon dans le sol.",
      blocks: [
        {
          type: "ul",
          items: [
            "**La mort des arbres.** Les morilles vivent en lien étroit avec les arbres. Quand ceux-ci meurent, le champignon perdrait sa source de nourriture et réagirait en produisant ses fructifications, c'est-à-dire les morilles. Pilz et al. notent que beaucoup de morilles fructifient près d'arbres déclinants ou morts, y compris hors incendie.",
            "**Un sol mis à nu.** Le feu consume la couche d'aiguilles et d'humus qui pourrait gêner la sortie des morilles.",
            "**Un sol qui se réchauffe plus vite.** La surface noircie absorbe mieux le rayonnement infrarouge : au printemps, le sol brûlé se réchauffe plus tôt que le sol voisin (Pilz et al.).",
            "**Un afflux de minéraux** libérés par les arbres et les aiguilles brûlés, et une chimie du sol modifiée (pH notamment).",
            "**Moins de concurrence** : le feu élimine une partie des autres organismes du sol.",
            "**Des réserves dormantes.** Le mycélium des morilles peut former des sclérotes, des masses compactes qui stockent des réserves ; Pilz et al. y voient une étape possible avant la fructification.",
          ],
        },
        {
          type: "p",
          text:
            "Pour les auteurs de l'étude de Yosemite, les morilles n'apparaîtraient que lorsque beaucoup de conditions coïncident : l'emplacement du champignon avant le feu, ce qui survit à l'incendie, la position des arbres, l'intensité du feu, puis la température et l'humidité du sol au printemps.",
        },
      ],
    },
    {
      id: "especes",
      h2: "Les morilles de feu sont-elles des espèces à part ?",
      answer:
        "En partie. La révision du genre publiée en 2012 dans la revue Mycologia distingue 19 espèces de morilles au Canada et aux États-Unis, dont 14 nouvellement décrites. Sur les brûlis de la première année, ce sont quelques espèces précises qui dominent, comme Morchella sextelata.",
      blocks: [
        {
          type: "p",
          text:
            "Ce travail de Michael Kuo et de ses coauteurs repose sur l'ADN : à l'œil, beaucoup de morilles se ressemblent. Avec les travaux qui l'ont précédé, il établit qu'il existe dans le monde au moins 50 espèces de morilles, la plupart propres à un seul continent.",
        },
        {
          type: "p",
          text:
            "Un mémoire de l'université du Wisconsin à La Crosse (Annie Schauster, 2020) a suivi des brûlis en Colombie-Britannique et au Montana. La première année, Morchella sextelata et Morchella eximia dominaient ; dès la deuxième année, des espèces non liées au feu prenaient le relais. L'analyse de leur génome suggère que ces morilles de feu se dispersent largement par leurs spores et persistent entre deux incendies sous forme de nombreux petits individus dormants.",
        },
      ],
    },
    {
      id: "foret",
      h2: "À quoi servent ces champignons dans une forêt brûlée ?",
      answer:
        "Ils font partie des premiers êtres vivants à recoloniser le sol. Leurs filaments retiennent la terre, aident l'eau à pénétrer un sol devenu hydrophobe et dégradent le charbon, ce qui relance le cycle des nutriments.",
      blocks: [
        {
          type: "p",
          text:
            "À l'université de la Colombie-Britannique, la mycologue Monika Fischer étudie ces champignons dits pyrophiles, « qui aiment le feu ». Son équipe retrouve les mêmes champignons pyrophiles dans des zones qui n'avaient pas brûlé depuis des siècles : elles attendraient dans le sol sous forme de spores dormantes plutôt que d'arriver par le vent. La morille est l'espèce comestible la plus connue de ce groupe ; elle sort souvent au printemps sur les zones brûlées l'année précédente.",
        },
        {
          type: "p",
          text:
            "En 2025, une équipe de l'université de Bologne a cultivé Morchella eximia en laboratoire sur de la terre prélevée un mois après un incendie de pinède, en Toscane. Le champignon a colonisé la terre brûlée et les fragments de charbon, dont il a modifié la structure chimique. Les auteurs y voient un indice : les morilles de feu pourraient participer à la dégradation du charbon, un rôle qui reste à confirmer.",
        },
      ],
    },
    {
      id: "consequences",
      h2: "Qu'est-ce que cela change pour la morille que l'on achète ?",
      answer:
        "Une morille de feu sauvage dépend d'un incendie de l'année précédente et d'un printemps favorable. Chaque saison, les zones de cueillette changent : c'est l'une des raisons de sa rareté et de son prix.",
      blocks: [
        {
          type: "p",
          text:
            "J'ai cueilli des morilles de feu pendant trois saisons, de 2022 à 2024, en Colombie-Britannique et au Yukon. Les cueilleurs suivent les feux de l'été précédent ; un brûlis donne surtout une saison, puis il faut en trouver un autre. Rien de tout cela ne se commande : c'est ce qui sépare la morille de feu de la morille de culture, qui pousse en serre ou en plein champ.",
        },
        {
          type: "p",
          text:
            "Pour aller plus loin : le [guide de la morille de feu](/guide-morilles-de-feu) et la [différence entre morille de feu et morille de culture](/morille-de-feu-ou-morille-de-culture).",
        },
      ],
    },
  ],
  sources: [
    {
      label:
        "Larson A. J., Cansler C. A., Cowdery S. G., Hiebert S., Furniss T. J., Swanson M. E., Lutz J. A. « Post-fire morel (Morchella) mushroom abundance, spatial structure, and harvest sustainability ». Forest Ecology and Management, vol. 377, p. 16-25, 2016.",
      url: "https://www.sciencedaily.com/releases/2016/07/160726123852.htm",
    },
    {
      label: "Université de Washington. « Morel mushrooms pop up, cluster together after wildfires », 11 octobre 2016.",
      url: "https://www.washington.edu/news/2016/10/11/morel-mushrooms-pop-up-cluster-together-after-wildfires/",
    },
    {
      label: "Scientific American (blog The Artful Amoeba). « In the Year Following Fire, a Mushroom Bonanza », 2016.",
      url: "https://www.scientificamerican.com/blog/artful-amoeba/in-the-year-following-fire-a-mushroom-bonanza/",
    },
    {
      label:
        "Pilz D. et al. « Ecology and management of morels harvested from the forests of western North America ». USDA Forest Service, rapport PNW-GTR-710, 2007.",
      url: "https://www.fs.usda.gov/pnw/pubs/pnw_gtr710.pdf",
    },
    {
      label:
        "Kuo M., Dewsbury D. R., O'Donnell K. et al. « Taxonomic revision of true morels (Morchella) in Canada and the United States ». Mycologia, vol. 104, 2012.",
      url: "https://scholars.eiu.edu/en/publications/taxonomic-revision-of-true-morels-morchella-in-canada-and-the-uni/",
    },
    {
      label:
        "Schauster A. B. « Genetic and genomic insights into the successional patterns and reproduction methods of fire-associated Morchella ». Mémoire, université du Wisconsin à La Crosse, 2020.",
      url: "https://minds.wisc.edu/items/68b5738f-8cc6-48bb-9e0c-e54dda0194f6",
    },
    {
      label: "Université de la Colombie-Britannique. « After the flames: How fire-loving fungi help B.C.'s forests recover », octobre 2025.",
      url: "https://news.ubc.ca/2025/10/how-fire-loving-fungi-help-b-c-forests-recover/",
    },
    {
      label:
        "Puliga F. et al. « In vitro microcosm study of Morchella eximia mycelial growth on post-wildfire burnt soil and charcoal fragments ». Italian Journal of Mycology, vol. 54, n° 1, p. 174-188, 2025.",
      url: "https://italianmycology.unibo.it/article/view/22299",
    },
    {
      label: "Gouvernement des Territoires du Nord-Ouest. « Morel harvesting ».",
      url: "https://www.iti.gov.nt.ca/en/morel-harvesting",
    },
  ],
};

export default article;
