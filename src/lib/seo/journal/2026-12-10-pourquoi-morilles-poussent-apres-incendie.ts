import type { JournalArticle } from "./types";
import paysageBrulis from "@/assets/landscape-canada.webp";
import morillesTapisAiguilles from "@/assets/morels/morilles-groupe-foret-brulee.webp";
import groupeSolBrule from "@/assets/morels/cluster-morilles-grises-incendie.webp";
import morilleRepousse from "@/assets/morels/morille-vegetation-repousse.webp";
import caissesRecolte from "@/assets/morels/caisses-recolte-morilles-canada.webp";

// Recherche du 2026-12-08, réécrite après la relecture de Valérian (ton plus narratif, ses observations de terrain dont les aiguilles tombées après le feu,
// nombre d'espèces revu d'après Richard et al. 2015). Chaque chiffre vient d'une des sources listées en bas.
const article: JournalArticle = {
  slug: "pourquoi-morilles-poussent-apres-incendie",
  theme: "science",
  metaTitle: "Pourquoi les morilles poussent après un incendie",
  metaDescription:
    "Morilles de feu : ce que j'ai vu sur les brûlis du Canada, ce que les chercheurs ont mesuré, et l'énigme qu'ils n'ont toujours pas résolue.",
  h1: "Pourquoi les morilles poussent-elles après un incendie ? Ce que j'ai vu sur les brûlis, et ce qu'en dit la science",
  lead:
    "Au printemps qui suit un grand feu de forêt, les cueilleurs de morilles partent sur les brûlis. J'en ai fait partie trois saisons, de 2022 à 2024, en Colombie-Britannique et au Yukon. Une question revient toujours : pourquoi les morilles sortent-elles justement là ? La réponse honnête est que personne ne le sait vraiment.",
  cover: {
    src: paysageBrulis,
    width: 1200,
    height: 675,
    alt: "Vallée de montagne au Canada, forêt brûlée aux troncs noirs, au soleil couchant",
    caption: "Un brûlis au Canada. Photo : Valérian Vilane.",
  },
  datePublished: "2026-12-10",
  dateModified: "2026-12-10",
  keywords: [
    "morille de feu",
    "pourquoi les morilles poussent après un incendie",
    "morilles après incendie",
    "champignons pyrophiles",
    "espèces de morilles",
  ],
  related: ["/guide-morilles-de-feu", "/morille-de-feu-ou-morille-de-culture", "/valerian-vilane"],
  sections: [
    {
      id: "printemps",
      h2: "Que se passe-t-il au printemps sur un brûlis ?",
      answer:
        "La forêt brûle pendant l'été ou l'automne. Au printemps suivant, sur le sol noirci, certaines morilles sortent en grand nombre. L'année d'après, elles sont déjà beaucoup plus rares.",
      blocks: [
        {
          type: "p",
          text:
            "Ce rythme est connu depuis longtemps. Le guide du Service des forêts des États-Unis consacré aux morilles de l'Ouest américain (Pilz et al., 2007) décrit des espèces qui ne sortent « qu'un an ou deux après les incendies ». Au Canada, le gouvernement des Territoires du Nord-Ouest le dit simplement : les morilles se récoltent en grand nombre sur les zones brûlées, surtout la première année.",
        },
        {
          type: "p",
          text:
            "Je ne suis jamais retourné sur un feu la deuxième année. Des cueilleurs qui l'ont fait pour vérifier me l'ont raconté : ils trouvaient moins d'une morille sur dix par rapport à la première année. Jamais assez pour en vivre. Le guide américain va dans le même sens : la deuxième année, ces morilles sortent en quantité réduite, parfois plus du tout.",
        },
      ],
    },
    {
      id: "yosemite",
      h2: "Qu'ont compté les chercheurs sur un brûlis ?",
      answer:
        "À Yosemite, en Californie, une équipe a fouillé une forêt brûlée placette par placette. Elle a trouvé les morilles presque uniquement là où le sol avait entièrement brûlé, et en petits groupes.",
      blocks: [
        {
          type: "p",
          text:
            "La parcelle de recherche avait brûlé en septembre 2013. En mai 2014, l'équipe d'Andrew Larson, de l'université du Montana, l'a quadrillée : 1 119 petites placettes inspectées, 595 morilles comptées. Là où moins de la moitié du sol avait brûlé, elle n'en a trouvé aucune. Et quand elle en trouvait une, il y en avait souvent d'autres à moins de sept mètres.",
        },
        {
          type: "p",
          text:
            "Les auteurs en ont tiré une conclusion rassurante : les forêts brûlées du parc pourraient produire plus d'un million de morilles par an, et la cueillette de loisir ne menace pas la ressource.",
        },
      ],
    },
    {
      id: "terrain",
      h2: "Est-ce ce que l'on voit sur les brûlis du Canada ?",
      answer:
        "Oui, avec un détail que les chiffres ne montrent pas. J'ai vu des groupes de morilles sur des sols complètement brûlés. Mais j'en ai vu aussi énormément sur des tapis d'aiguilles : celles que les arbres brûlés laissent tomber après l'incendie.",
      blocks: [
        {
          type: "p",
          text:
            "Ce tapis trompe l'œil. On croirait une zone épargnée par le feu ; c'est au contraire le signe que les arbres au-dessus ont brûlé. Leurs aiguilles grillées tombent après le passage du feu et recouvrent le sol noirci. Au printemps, les morilles percent à travers.",
        },
        {
          type: "p",
          text:
            "Pour les chercheurs de Yosemite, les morilles n'apparaissent que lorsque beaucoup de conditions coïncident, de l'intensité du feu à l'humidité du sol au printemps. C'est ce qui rend la cueillette difficile à prévoir. On sait sur quels feux partir. On ne sait jamais à l'avance quel versant donnera.",
        },
      ],
      image: {
        src: morillesTapisAiguilles,
        width: 600,
        height: 1067,
        alt: "Dizaines de morilles sur un tapis d'aiguilles tombées, sous des arbres brûlés",
        caption: "Un tapis d'aiguilles tombées des arbres brûlés : les morilles percent à travers. Photo : Valérian Vilane.",
      },
    },
    {
      id: "pourquoi",
      h2: "Pourquoi le feu fait-il sortir les morilles ?",
      answer:
        "Personne ne le sait avec certitude. En 2016, l'écologue Alina Cansler, coautrice de l'étude de Yosemite, le disait sans détour : « Nous ne savons pas pourquoi ces espèces fructifient après un feu. »",
      blocks: [
        {
          type: "p",
          text: "Les chercheurs ont plusieurs pistes. Aucune n'est démontrée, et plusieurs jouent sans doute ensemble :",
        },
        {
          type: "ul",
          items: [
            "**Les arbres meurent.** La morille vit en lien étroit avec eux. Privée de cette source de nourriture, elle réagirait en produisant ses fructifications : les morilles.",
            "**Le sol est mis à nu.** Le feu consume l'humus qui pourrait gêner leur sortie.",
            "**Le sol noir chauffe plus vite.** Il absorbe mieux le rayonnement et se réchauffe plus tôt au printemps (Pilz et al.).",
            "**Les cendres apportent des minéraux** et changent la chimie du sol.",
            "**La concurrence disparaît** : le feu élimine une partie des autres organismes du sol.",
            "**La morille a des réserves.** Elle peut former des sclérotes, de petites masses qui stockent de quoi fructifier vite.",
          ],
        },
      ],
    },
    {
      id: "especes",
      h2: "Combien existe-t-il d'espèces de morilles ?",
      answer:
        "Beaucoup plus qu'on ne le croyait. En 2015, une révision fondée sur l'ADN reconnaissait 65 espèces dans le monde, dont 22 en Amérique du Nord. Sur les brûlis, quelques-unes font l'essentiel de la récolte.",
      blocks: [
        {
          type: "p",
          text:
            "Sur le terrain, j'avais l'impression d'en voir bien plus qu'une poignée : des brunes, des blondes, des grises, de toutes les formes et de toutes les tailles. Les mycologues ont longtemps eu le même mal à s'accorder : selon les auteurs, on comptait de 3 à 34 espèces. Aujourd'hui, ils ne se fient plus à l'œil. C'est l'ADN qui tranche.",
        },
        {
          type: "p",
          text:
            "En 2012, Michael Kuo et ses collègues ont décrit 19 espèces au Canada et aux États-Unis, dont 14 nouvelles ; certains de ces noms se sont révélés ensuite être des doublons. En 2015, une équipe européenne et américaine (Richard et al.) a remis tout le genre à plat : 22 espèces en Amérique du Nord, 21 en Europe, dont 7 communes aux deux continents. Sur les brûlis de Colombie-Britannique et du Montana, un mémoire de 2020 trouvait surtout deux espèces la première année : Morchella sextelata et Morchella eximia.",
        },
      ],
      image: {
        src: groupeSolBrule,
        width: 600,
        height: 338,
        alt: "Groupe de morilles grises sur sol noir après un incendie",
        caption: "Un groupe de morilles sur sol complètement brûlé. Photo : Valérian Vilane.",
      },
    },
    {
      id: "foret",
      h2: "À quoi servent ces champignons dans une forêt brûlée ?",
      answer:
        "Ils sont parmi les premiers à revenir. Leurs filaments retiennent la terre et dégradent le charbon : ils aident la forêt à repartir.",
      blocks: [
        {
          type: "p",
          text:
            "À l'université de la Colombie-Britannique, la mycologue Monika Fischer étudie ces champignons « qui aiment le feu ». Son équipe les retrouve même dans des sols qui n'avaient pas brûlé depuis des siècles : ils attendraient là, sous forme de spores dormantes, le prochain incendie. En 2025, une équipe de l'université de Bologne a montré en laboratoire qu'une morille de feu, Morchella eximia, colonise la terre brûlée et les fragments de charbon.",
        },
      ],
      image: {
        src: morilleRepousse,
        width: 600,
        height: 1067,
        alt: "Morille au milieu des jeunes pousses qui repartent sur un brûlis",
        caption: "La végétation repart déjà autour des morilles. Photo : Valérian Vilane.",
      },
    },
    {
      id: "rarete",
      h2: "Qu'est-ce que cela change pour la morille que vous achetez ?",
      answer:
        "Une morille de feu dépend d'un incendie de l'année précédente et d'un printemps favorable. Chaque saison, il faut trouver de nouveaux brûlis. C'est ce qui fait sa rareté, et son prix.",
      blocks: [
        {
          type: "p",
          text:
            "Rien de tout cela ne se commande. C'est la grande différence avec la morille de culture, qui pousse en serre ou en plein champ. Pour aller plus loin : le [guide de la morille de feu](/guide-morilles-de-feu) et la [différence entre morille de feu et morille de culture](/morille-de-feu-ou-morille-de-culture).",
        },
      ],
      image: {
        src: caissesRecolte,
        width: 600,
        height: 338,
        alt: "Cinq caisses de morilles fraîches posées dans l'herbe après la cueillette",
        caption: "Des morilles fraîches après la cueillette, avant le séchage. Photo : Valérian Vilane.",
      },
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
        "Richard F., Bellanger J.-M., Clowez P. et al. « True morels (Morchella, Pezizales) of Europe and North America: evolutionary relationships inferred from multilocus data and a unified taxonomy ». Mycologia, vol. 107, n° 2, p. 359-382, 2015.",
      url: "https://treebase.org/treebase-web/search/study/summary.html?id=16395",
    },
    {
      label:
        "Kuo M., Dewsbury D. R., O'Donnell K. et al. « Taxonomic revision of true morels (Morchella) in Canada and the United States ». Mycologia, vol. 104, 2012.",
      url: "https://scholars.eiu.edu/en/publications/taxonomic-revision-of-true-morels-morchella-in-canada-and-the-uni/",
    },
    {
      label: "Wikipédia (anglais). « Morchella » : nombre d'espèces reconnues selon les auteurs, des années 1930 à aujourd'hui.",
      url: "https://en.wikipedia.org/wiki/Morchella",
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
