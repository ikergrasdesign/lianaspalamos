# Projecte: Lianas Palamós

## Stack Tecnològic
- Next.js (App Router) amb TypeScript.
- Tailwind CSS (v4) per als estils.
- Framer Motion per a animacions d'alta qualitat.
- shadcn/ui com a base de components.

## Convencions de Disseny
- **Paleta de Colors:**
  - Fons: `stone-50` (Arena/Eearthy).
  - Text: `stone-900` (Carbó).
  - Accents: `orange-700` (Terracota/Umami).
- **Estètica:** Minimalista, càlida i sofisticada. Ús de tipografies sans-serif netes i tocs de serifa itàlica per a èmfasi (concepte umami).

## Workflow de Desenvolupament
- Totes les noves seccions de la landing han de ser "Client Components" si utilitzen `framer-motion`.
- Els components UI s'han d'ubicar a `src/components/ui/`.
- Preferència per l'ús de `lucide-react` per a la iconografia.
