// Étape 1 : définir un type pour les props du composant.
// Ici, name est obligatoire et doit être une chaîne de caractères.

import type { FC } from 'react'

interface GreetingProps {
  name: string
}

// Étape 2 : convertir le composant fonctionnel en TypeScript.
// Le type FC<GreetingProps> précise que ce composant reçoit des props typées.
const Greeting: FC<GreetingProps> = ({ name }) => {
  return <p>Bonjour, {name} !</p>
}

export default Greeting
