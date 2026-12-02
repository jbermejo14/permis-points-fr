import React from 'react';
import { getLiensReseau } from '@/lib/reseau';

const RESEAU_LIENS_TITRE = 'Autres outils pour ce département';
const RESEAU_LIENS_TITRE_ID = 'reseau-liens-titre';

interface ReseauLiensProps {
  /** Clé de la page dans le fichier de réseau (chemin depuis la racine du domaine, sans barre finale). */
  cle: string;
}

/**
 * Liens vers les pages équivalentes des autres outils Ododex. N'affiche rien s'il n'y a pas de liens.
 * Les href appartiennent à une autre section : on les utilise tels quels, sans <Link> ni chemin de base.
 */
export function ReseauLiens({ cle }: ReseauLiensProps) {
  const liens = getLiensReseau(cle);
  if (liens.length === 0) return null;

  return (
    <section aria-labelledby={RESEAU_LIENS_TITRE_ID} className="card space-y-4">
      <h2 id={RESEAU_LIENS_TITRE_ID} className="text-xl font-extrabold text-fg">{RESEAU_LIENS_TITRE}</h2>
      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        {liens.map((lien) => (
          <li key={lien.href} className="min-w-0">
            <a
              href={lien.href}
              className="block p-3 rounded-xl border border-line bg-surface hover:border-accent hover:bg-accent/5 transition-all text-xs font-bold text-fg"
            >
              {lien.texto}
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
