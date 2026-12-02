import React from 'react';
import { getSectionsReseau } from '@/lib/reseau';

const FOOTER_RESEAU_TITRE = 'Les autres outils Ododex';

/** Liste des autres outils Ododex ; n'affiche rien sans réseau (développement local). */
export function FooterReseau() {
  const sections = getSectionsReseau();
  if (sections.length === 0) return null;

  return (
    <nav aria-label={FOOTER_RESEAU_TITRE} className="pt-2 border-t border-line/60">
      <p className="font-semibold text-fg mb-2">{FOOTER_RESEAU_TITRE}</p>
      <ul className="flex flex-wrap gap-x-4 gap-y-2 text-xs">
        {sections.map((section) => (
          <li key={section.ruta}>
            <a href={section.ruta} className="hover:text-fg hover:underline font-semibold">
              {section.nombre}
            </a>{' '}
            : {section.descripcion}
          </li>
        ))}
      </ul>
    </nav>
  );
}
