import { Link } from "react-router-dom";
import LegalPage from "@/components/LegalPage";
import { EDITEUR } from "@/lib/legal";
import { PREORDER_2027 } from "@/lib/preorder";
import {
  CH_SHIPPING_FROM_1KG_CENTS,
  CH_SHIPPING_UNDER_1KG_CENTS,
  PRO_PACK_GRAMS,
  PRO_SHIPPING_BUSINESS_DAYS,
  formatEurosLocale,
} from "@/lib/proPricing";
import { sampleOfferText } from "@/lib/sample";

// Livraison des commandes professionnelles : France (port inclus) et Suisse (port facturé), depuis le 2026-11-30.
const Livraison = () => (
  <LegalPage
    title="Livraison"
    titleHighlight="et réclamations"
    seoTitle="Livraison des morilles, port inclus | Morilles du Canada"
    description={`Commandes professionnelles livrées en France, port inclus, et en Suisse, en sachets sous vide de ${PRO_PACK_GRAMS} g, expédiées sous ${PRO_SHIPPING_BUSINESS_DAYS} jours ouvrés en colis suivi.`}
    path="/livraison"
    breadcrumb="Livraison"
  >
    <section>
      <h2>Zone et frais</h2>
      <p>
        <strong>France : port inclus.</strong> Le prix de la grille est votre coût final, sans frais de livraison à ajouter.
      </p>
      <p>
        <strong>Suisse : mêmes prix qu'en France</strong>, avec un port de {formatEurosLocale(CH_SHIPPING_UNDER_1KG_CENTS)}{" "}
        sous 1 kg et de {formatEurosLocale(CH_SHIPPING_FROM_1KG_CENTS)} dès 1 kg. Les éventuels droits
        et taxes d'importation suisses (TVA comprise), ainsi que les frais du transporteur, sont réglés par le
        destinataire à la livraison.
      </p>
    </section>

    <section>
      <h2>Délai et suivi</h2>
      <p>
        Le stock est en France. Chaque commande est expédiée <strong>sous {PRO_SHIPPING_BUSINESS_DAYS} jours ouvrés</strong>{" "}
        après réception du paiement, en colis suivi. Le numéro de suivi vous est envoyé par email à l'expédition.
      </p>
    </section>

    <section>
      <h2>Conditionnement</h2>
      <p>
        Les morilles sont livrées en <strong>sachets sous vide de {PRO_PACK_GRAMS} g</strong> : par exemple, 3 kg = 12
        sachets. Produit sec, sans chaîne du froid.
        L'échantillon (pot en verre de 30 g) se commande en ligne : {sampleOfferText("fr").replace(/^Pot de 30 g à /, "")}.
      </p>
    </section>

    <section>
      <h2>Réception et réclamations</h2>
      <p>
        Vérifiez le colis à la réception. En cas d'avarie ou de manquant, émettez des réserves précises auprès du transporteur
        et écrivez-moi <strong>dans les 48 heures</strong> à <a href={`mailto:${EDITEUR.email}`}>{EDITEUR.email}</a>, avec
        des photos. Je vous proposerai un renvoi ou un remboursement.
      </p>
    </section>

    <section>
      <h2>Précommande saison {PREORDER_2027.season}</h2>
      <p>
        Les précommandes sont livrées en {PREORDER_2027.delivery.fr}, en France, port inclus. Voir la page{" "}
        <Link to="/precommande-2027">Précommande 2027</Link>.
      </p>
    </section>

    <section>
      <h2>Conditions complètes</h2>
      <p>
        Voir les <Link to="/cgv">conditions générales de vente aux professionnels</Link>.
      </p>
    </section>
  </LegalPage>
);

export default Livraison;
