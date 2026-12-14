import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

import { noindexPageMetadata } from "@/lib/seo";

export const metadata: Metadata = noindexPageMetadata("akroPrivacy", "fr");

/**
 * Politique de confidentialité de l'application iPhone AKRO, distincte de
 * celle du site. Apple exige une URL publique, la même sur la fiche App Store
 * et dans l'app (onglet Profil) : ne pas déplacer cette page.
 *
 * Date écrite en dur, pas celle du build : elle doit dire quand le texte a
 * vraiment changé.
 */
const UPDATED_AT = "14 décembre 2026";

const sections = [
  {
    title: "1. Qui est responsable",
    content: [
      "AKRO est une application de suivi de musculation éditée à titre personnel par **Adil KHADICH**.",
      "**Contact :** contact@akwebsolutions.fr",
    ],
  },
  {
    title: "2. En résumé",
    content: [
      "• **Aucun compte** à créer",
      "• **Aucune publicité, aucun traceur, aucun outil de mesure d'audience**",
      "• Vos données sont enregistrées **sur votre iPhone** : l'éditeur n'y a pas accès et n'en reçoit aucune copie",
      "• Le seul échange avec Internet est la recherche d'un produit par son **code-barres** (point 5)",
    ],
  },
  {
    title: "3. Données enregistrées sur votre iPhone",
    content: [
      "Selon ce que vous choisissez de saisir :",
      "• **Profil** : prénom, taille, année de naissance, sexe, objectif, photo de profil",
      "• **Entraînement** : séances, exercices, séries, modèles et séances programmées",
      "• **Suivi** : pesées, repas, eau et compléments",
      "Elles servent uniquement à faire fonctionner l'application : historique, statistiques, niveaux, rappels et widgets.",
      "Si vous sauvegardez votre iPhone (iCloud ou ordinateur), ces données peuvent faire partie de la sauvegarde, gérée par Apple ou par vous.",
    ],
  },
  {
    title: "4. Apple Santé",
    content: [
      "La connexion à Santé est **facultative** et se fait avec votre autorisation, modifiable à tout moment dans l'app Santé.",
      "• **En écriture** : AKRO peut y ajouter vos séances et vos pesées",
      "• **En lecture** : AKRO peut lire votre sommeil et vos pas pour calculer votre forme du jour. Ce calcul se fait sur l'iPhone, et ces données ne sont pas conservées par l'application",
      "Les données de Santé ne sont **jamais** transmises à l'éditeur ni à un tiers, ni utilisées à des fins publicitaires.",
    ],
  },
  {
    title: "5. Recherche de produits (Open Food Facts)",
    content: [
      "Quand vous scannez un code-barres, AKRO interroge la base publique **Open Food Facts**. Ce service reçoit le code-barres et, comme pour toute connexion à Internet, votre adresse IP. Ni votre profil ni vos repas ne lui sont envoyés.",
      "Sa politique de confidentialité : https://world.openfoodfacts.org/privacy",
    ],
  },
  {
    title: "6. Autorisations demandées",
    content: [
      "• **Appareil photo** : prendre votre photo de profil et scanner les codes-barres. Les images du scanner ne sont pas enregistrées",
      "• **Photos** : choisir votre photo de profil",
      "• **Notifications** : fin du repos, séances programmées et rappels de compléments. Elles sont programmées par l'iPhone lui-même, sans serveur",
      "Chaque autorisation peut être refusée ou retirée dans les Réglages de l'iPhone. Le reste de l'application continue de fonctionner.",
    ],
  },
  {
    title: "7. Conservation et suppression",
    content: [
      "Vos données restent sur l'iPhone tant que vous les gardez. Depuis l'onglet **Profil**, vous pouvez :",
      "• les récupérer dans un fichier avec **« Exporter mes données »**. Ce fichier va là où vous décidez de l'envoyer",
      "• effacer votre profil et votre historique avec **« Tout effacer »**. Vos exercices, modèles et repas habituels sont conservés",
      "**Supprimer l'application** efface toutes les données qu'elle contient. Les séances et pesées déjà ajoutées à Santé se suppriment dans l'app Santé.",
    ],
  },
  {
    title: "8. Vos droits",
    content: [
      "Le RGPD vous donne un droit d'accès, de rectification, d'effacement et de portabilité. Comme vos données ne quittent pas votre iPhone, vous les exercez directement dans l'application, sans passer par l'éditeur.",
      "Si vous nous écrivez, votre adresse e-mail et votre message servent uniquement à vous répondre et sont conservés 3 ans au maximum.",
      "Pour toute question : **contact@akwebsolutions.fr**. Vous pouvez aussi adresser une réclamation à la **CNIL** : www.cnil.fr",
    ],
  },
  {
    title: "9. Modifications",
    content: [
      "Si l'application évolue et que le traitement des données change, cette page est mise à jour avant la sortie de la nouvelle version, et sa date modifiée.",
    ],
  },
];

function renderLine(line: string) {
  const parts = line.split(/\*\*(.*?)\*\*/g);
  return parts.map((part, i) =>
    i % 2 === 1 ? (
      <span key={i} className="font-medium text-[var(--foreground)]">
        {part}
      </span>
    ) : (
      part
    )
  );
}

export default function AkroConfidentialitePage() {
  return (
    <div className="min-h-screen bg-[var(--background)] text-[var(--foreground)]">
      <Header />
      <main id="main">
        <section className="pt-36 pb-24 md:pt-44 md:pb-32">
          <div className="mx-auto w-[min(100%-2rem,52rem)]">
            {/* Header */}
            <div className="mb-14">
              <Link
                href="/"
                className="mb-8 inline-flex items-center gap-1.5 text-[0.8rem] uppercase tracking-[0.1em] text-[var(--muted)] transition-colors hover:text-[var(--foreground)]"
              >
                ← Retour
              </Link>
              <h1 className="text-4xl font-semibold leading-tight md:text-5xl">
                AKRO : politique de confidentialité
              </h1>
              <p className="mt-4 text-[0.9rem] text-[var(--muted)]">
                Dernière mise à jour : {UPDATED_AT}
              </p>
              <p className="mt-3 max-w-lg text-[0.9rem] leading-relaxed text-[var(--muted)]">
                AKRO garde vos données sur votre iPhone. Cette page explique lesquelles,
                à quoi elles servent et comment les supprimer.
              </p>
            </div>

            {/* Sections */}
            <div className="flex flex-col gap-6">
              {sections.map((s) => (
                <div key={s.title} className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-7 md:p-8">
                  <h2 className="mb-5 text-[1rem] font-semibold uppercase tracking-[0.08em] text-[var(--foreground)]">
                    {s.title}
                  </h2>
                  <div className="flex flex-col gap-2.5">
                    {s.content.map((line, i) => (
                      <p key={i} className="text-[0.9rem] leading-relaxed text-[var(--muted)]">
                        {renderLine(line)}
                      </p>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Footer note */}
            <div className="mt-10 rounded-xl border border-[var(--border)] bg-[var(--card)] px-6 py-5 text-[0.8125rem] text-[var(--muted)]">
              Des questions sur la confidentialité ou l’application ?{" "}
              <a
                href="mailto:contact@akwebsolutions.fr"
                className="font-medium text-[var(--foreground)] underline underline-offset-2 hover:no-underline"
              >
                Écrivez-nous
              </a>
              .
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
