import type { JournalArticle } from "./types";
import trioBlondes from "@/assets/morels/trio-morilles-blondes-sous-bois.webp";
import morilleDoree from "@/assets/morels/morille-doree-charbon-foret.webp";
import alveoles from "@/assets/morels/gros-plan-alveoles-morille.webp";
import morillesAiguilles from "@/assets/morels/morels-overhead-needles.webp";
import trioSombre from "@/assets/morels/morels-trio-dark.webp";

// Recherche du 2026-12-24. Chaque fait vient d'une des sources listées en bas, lue ce jour-là.
// Aucune source trouvée ne date l'accord ni ne nomme son inventeur : le texte le dit.
// Eau de trempage : l'article suit l'avis publié par l'Anses en décembre 2026 (ne pas la réutiliser).
const article: JournalArticle = {
  slug: "morilles-vin-jaune-histoire-accord",
  theme: "cuisine",
  metaTitle: "Morilles et vin jaune : l'histoire d'un accord",
  metaDescription:
    "Pourquoi les morilles et le vin jaune vont si bien ensemble, le poulet de Bresse qui les réunit, et la bonne méthode avec des morilles séchées.",
  h1: "Morilles et vin jaune : d'où vient cet accord, et comment le réussir ?",
  lead:
    "Cet accord ressemble à une histoire de voisinage, entre Jura et Bresse : un vin qui sent la noix, une volaille de Bresse, de la crème et des morilles. Je n'ai trouvé aucune source sérieuse qui lui donne une date ou un inventeur. On connaît mieux l'histoire de ses ingrédients. La voici, avec une méthode sûre pour les morilles séchées.",
  cover: {
    src: trioBlondes,
    width: 600,
    height: 338,
    alt: "Trois morilles blondes aux alvéoles profondes, sur un tapis d'aiguilles rousses",
    caption: "Des morilles blondes dans les aiguilles. Photo : Valérian Vilane.",
  },
  datePublished: "2026-12-24",
  dateModified: "2026-12-24",
  keywords: [
    "morilles vin jaune",
    "poulet aux morilles et vin jaune",
    "volaille de Bresse aux morilles",
    "accord vin jaune morilles",
    "morilles séchées cuisson",
  ],
  related: ["/recettes", "/morille-de-feu-ou-morille-de-culture", "/valerian-vilane"],
  sections: [
    {
      id: "origine",
      h2: "Qui a inventé l'accord entre morilles et vin jaune ?",
      answer:
        "Personne que l'on puisse nommer avec certitude. Les sources que j'ai lues ne donnent ni date ni auteur. Elles montrent en revanche un voisinage : le vin et une partie de la zone de la volaille de Bresse se trouvent dans le Jura.",
      blocks: [
        {
          type: "p",
          text:
            "On aimerait une belle légende. Un cuisinier, un soir d'hiver, une bouteille ouverte par hasard. Je n'en ai pas à vous offrir. Et je préfère ne pas en fabriquer une.",
        },
        {
          type: "p",
          text:
            "Le vignoble, lui, est ancien. L'Institut national de l'origine et de la qualité (INAO) écrit que les témoignages sur un vignoble réputé dans le Jura abondent à partir de l'an 1000. Le cahier des charges du Château-Chalon rappelle aussi l'abbaye des Abbesses, sur place, avant le dixième siècle. Cela raconte l'âge de la vigne. Cela ne date pas le plat.",
        },
        {
          type: "p",
          text:
            "Côté volaille, la zone de l'appellation Volaille de Bresse couvre des communes de trois départements : l'Ain, la Saône-et-Loire et le Jura. Le vin et la volaille sont donc voisins. C'est sans doute la piste la plus simple : on cuisine ce que l'on a près de soi. Mais c'est mon interprétation, pas un fait d'archive.",
        },
        {
          type: "p",
          text:
            "Une date revient pourtant deux fois. En 1936, l'appellation Château-Chalon est reconnue par décret. La même année, le tribunal de Bourg-en-Bresse définit l'appellation de la volaille de Bresse. Le vin et l'oiseau reçoivent chacun leur nom protégé. Le plat, lui, reste libre : chaque cuisine le fait à sa façon.",
        },
      ],
    },
    {
      id: "vin-jaune",
      h2: "Qu'est-ce que le vin jaune, au juste ?",
      answer:
        "Un vin blanc sec du Jura, élevé des années en fût sans que l'on refasse le niveau. Un voile de levures se forme à la surface et lui donne son goût.",
      blocks: [
        {
          type: "p",
          text:
            "Imaginez un fût qui n'est pas plein. Ailleurs, on le compléterait pour protéger le vin. Ici, on le laisse tel quel. Des levures forment alors un voile à la surface. Les vignerons parlent d'élevage « sous voile ».",
        },
        {
          type: "p",
          text:
            "La patience est longue. Pour l'appellation Château-Chalon, le vin vient du seul cépage savagnin. Il reste en fût de chêne jusqu'au 15 décembre de la sixième année après la récolte, dont au moins 60 mois sous voile. Il ne se vend qu'à partir de la septième année. D'autres appellations du Jura, comme les Côtes du Jura, produisent aussi du vin jaune.",
        },
        {
          type: "p",
          text:
            "À la fin, il se met en bouteille dans un flacon à part, le clavelin, de 62 centilitres. Le guide des vins du Jura y voit ce qui reste d'un litre de savagnin après l'élevage.",
        },
      ],
      image: {
        src: morilleDoree,
        width: 600,
        height: 338,
        alt: "Morille dorée sur un sol noirci, devant des troncs et de jeunes pousses",
        caption: "Une morille dorée sur sol brûlé. Photo : Valérian Vilane.",
      },
    },
    {
      id: "pourquoi",
      h2: "Pourquoi cet accord fonctionne-t-il si bien ?",
      answer:
        "Le vin jaune a une voix forte : noix, épices, parfois curry. La morille aussi, avec son arôme intense. Aucun des deux ne disparaît devant l'autre.",
      blocks: [
        {
          type: "p",
          text:
            "Le cahier des charges du Château-Chalon décrit des arômes de fruits secs, la noix en particulier, et des épices comme le curry ou la cannelle. L'INAO, pour le vin jaune des Côtes du Jura, parle d'un vin sec au goût de noix, de pomme et d'épices. Le guide des vins du Jura ajoute, parmi ses repères de dégustation, les champignons.",
        },
        {
          type: "p",
          text:
            "La morille apporte un arôme intense et une chair ferme. Elle tient dans une sauce. Ses alvéoles la retiennent. La crème fait le lien entre les deux : elle arrondit le vin et porte le champignon.",
        },
        {
          type: "p",
          text:
            "Cette explication est celle d'une table, pas d'un laboratoire. Je n'ai lu aucune étude qui démontre pourquoi ces deux produits s'accordent. Fiez-vous à votre palais : goûtez la sauce avant et après le vin.",
        },
      ],
      image: {
        src: alveoles,
        width: 600,
        height: 1067,
        alt: "Gros plan vu de dessus sur les alvéoles d'une morille",
        caption: "Les alvéoles d'une morille, vues de près. Photo : Valérian Vilane.",
      },
    },
    {
      id: "plat",
      h2: "Quel est le plat classique ?",
      answer:
        "Le poulet de Bresse aux morilles et au vin jaune. La volaille mijote, les morilles rejoignent la crème, et le vin jaune arrive à la toute fin.",
      blocks: [
        {
          type: "p",
          text:
            "La volaille n'est pas un détail. Le poulet de Bresse est blanc, avec des pattes bleues. Il grandit avec un libre accès à un parcours herbeux, et il a au moins 108 jours. En 1825, Brillat-Savarin donnait déjà la préférence à la Bresse, à propos de la poularde.",
        },
        {
          type: "p",
          text:
            "La race et l'élevage sont encadrés. Le maïs fait au moins 40 % de sa ration. La fin se passe au calme, dans des cages placées dans un local sombre et calme, que l'on appelle des épinettes.",
        },
        {
          type: "p",
          text:
            "Le guide des vins du Jura publie sa version. Les morceaux de poulet de Bresse sont dorés en cocotte avec un oignon. On déglace au vin blanc du Jura, on couvre, on laisse cuire environ une heure. La sauce se fait à part, avec la crème et les morilles. Puis vient le geste important : on coupe le feu, et seulement alors on ajoute le vin jaune.",
        },
        {
          type: "p",
          text:
            "Pour six à huit personnes, il prévoit un poulet de Bresse, 40 g de morilles séchées, de la crème entière et 10 cl de vin jaune. La cuisson du poulet se fait avec un vin blanc plus simple. Le vin jaune est gardé pour la fin. Prenez ces quantités comme un repère, et ajustez-les à votre carte.",
        },
        {
          type: "p",
          text:
            "On garde ainsi son caractère. On sert aussitôt, avec du riz ou un gratin. Sur un point, en revanche, je ne suivrais pas cette recette : l'eau de trempage.",
        },
      ],
    },
    {
      id: "trempage",
      h2: "Peut-on utiliser l'eau de trempage dans la sauce ?",
      answer:
        "L'Anses dit non. Dans son bulletin de décembre 2026, elle demande de ne pas utiliser l'eau de réhydratation ou de cuisson des morilles pour les sauces ou les risottos.",
      blocks: [
        {
          type: "p",
          text:
            "Beaucoup de cuisiniers ont appris l'inverse : filtrer ce jus brun et le verser dans la sauce. Des recettes publiées le font, dont celle citée plus haut. L'avis de l'Agence nationale de sécurité sanitaire est clair, et il est récent. Je vous conseille de le suivre et de jeter cette eau.",
        },
        {
          type: "p",
          text:
            "Je comprends le réflexe. Ce jus sent bon, et on a l'impression de jeter le meilleur. Mais l'article de l'Anses est coécrit avec des médecins des centres antipoison de Lyon et de Paris. Il vise précisément les sauces et les risottos. Si votre fiche recette prévoit encore ce jus, c'est le moment de la corriger.",
        },
        {
          type: "p",
          text:
            "Pour mouiller la sauce, prenez un fond de volaille. Les sucs de la cocotte et le vin jaune feront le reste.",
        },
      ],
      image: {
        src: morillesAiguilles,
        width: 600,
        height: 338,
        alt: "Plusieurs morilles grises vues de dessus, sur un lit d'aiguilles et de charbon",
        caption: "Des morilles fraîches vues de dessus. Photo : Valérian Vilane.",
      },
    },
    {
      id: "cuisson",
      h2: "Combien de temps faut-il cuire les morilles ?",
      answer:
        "Longtemps. L'Anses indique 15 minutes dans l'eau bouillante, en jetant cette eau, ou 20 à 30 minutes à la poêle. Tox Info Suisse demande au moins 20 minutes. Une morille ne se mange jamais crue.",
      blocks: [
        {
          type: "p",
          text:
            "Le séchage ne cuit pas la morille. Une morille séchée reste crue. L'Anses l'écrit ainsi : « La réhydratation seule des morilles séchées ne suffit en aucun cas à les rendre comestibles. »",
        },
        {
          type: "p",
          text:
            "Mal cuites, les morilles peuvent provoquer des troubles digestifs, parfois neurologiques. Une longue cuisson réduit le risque, sans le supprimer tout à fait. L'Anses conseille aussi de ne pas en manger de grandes quantités, ni à plusieurs repas de suite. En cas de malaise, appelez un centre antipoison ou un médecin. En cas d'urgence vitale, appelez le 15 ou le 112.",
        },
        {
          type: "p",
          text:
            "Attention à la sauce qui trompe. Des morilles qui ont trempé, puis frémi quelques minutes dans la crème, paraissent prêtes. Elles sont souples, elles sentent bon. Cela ne dit rien de leur cuisson. Comptez le temps avec une minuterie, avant d'assembler le plat.",
        },
      ],
    },
    {
      id: "chef",
      h2: "Comment un chef peut-il l'organiser avec des morilles séchées ?",
      answer:
        "En séparant trois temps : réhydrater et jeter l'eau, cuire les morilles à fond, puis finir la sauce au vin jaune hors du feu.",
      blocks: [
        {
          type: "ul",
          items: [
            "**Réhydrater** les morilles. Elles gonflent nettement. Égouttez-les, rincez les alvéoles, jetez l'eau.",
            "**Cuire** les morilles : 15 minutes à l'eau bouillante, puis égoutter, ou 20 à 30 minutes à la poêle.",
            "**Lier** avec le fond et la crème dans les sucs de la volaille.",
            "**Finir** au vin jaune, feu coupé, et servir sans attendre.",
          ],
        },
        {
          type: "p",
          text:
            "Notez le temps de cuisson des morilles sur la fiche recette, pour que toute la brigade fasse pareil. Le site de Jura Tourisme conseille de servir le vin jaune entre 13 et 15 °C.",
        },
        {
          type: "p",
          text:
            "Et les morilles de feu ? J'en ai cueilli pendant trois saisons, de 2022 à 2024, en Colombie-Britannique et au Yukon. Elles poussent au printemps qui suit un incendie. Elles sont sauvages, et se cuisinent avec la même rigueur que toutes les morilles. Pour ce qui les distingue des morilles cultivées, lisez [morille de feu ou morille de culture](/morille-de-feu-ou-morille-de-culture).",
        },
      ],
      image: {
        src: trioSombre,
        width: 600,
        height: 1067,
        alt: "Trois morilles sombres serrées les unes contre les autres sur un sol brûlé",
        caption: "Trois morilles côte à côte sur un brûlis. Photo : Valérian Vilane.",
      },
    },
  ],
  sources: [
    {
      label:
        "Sinno-Tellier S., Balbi A., Paret N., Langrand J. « Morilles séchées : les réhydrater et bien les cuire avant de les consommer ». Anses, Vigilance des toxines naturelles n° 30, décembre 2026.",
      url: "https://www.anses.fr/system/files/VigilAnses_N30%20FR.pdf",
    },
    {
      label: "Tox Info Suisse. « Morels: indulge with caution » (conseils de cuisson des morilles).",
      url: "https://www.toxinfo.ch/morels_indulge_with_caution",
    },
    {
      label: "Comité interprofessionnel des vins du Jura. Guide des vins du Jura (vin jaune et recette du poulet aux morilles).",
      url: "https://www.jura-vins.com/medias/nos-vins/3-guide-vins-jura/VDJ-guide2015new-V2-Francais.pdf",
    },
    {
      label: "Cahier des charges de l'appellation d'origine contrôlée Château-Chalon.",
      url: "https://www.jura-vins.com/medias/nos-vins/1-appellations/3-aoc-chateau-chalon/Cahier_des_charges_Chateau-Chalon.pdf",
    },
    {
      label: "INAO. Fiche produit « Côtes du Jura vin jaune » (AOP).",
      url: "https://www.inao.gouv.fr/node/6268/printable/pdf",
    },
    {
      label: "INAO. Cahier des charges de l'appellation d'origine « Volaille de Bresse » (projet modifié, approuvé par le comité national en 2018).",
      url: "https://extranet.inao.gouv.fr/fichier/PNOCDCAOPVolailleBresse2018.pdf",
    },
    {
      label: "Jura Tourisme. « Le vin jaune » (température de service).",
      url: "https://www.jura-tourism.com/vivre-le-jura/deguster/vins-du-jura/vins-jura-appellations/vin-jaune/",
    },
  ],
};

export default article;
