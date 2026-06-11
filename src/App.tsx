// Étape 3 : utiliser les composants convertis dans la page principale.
// Le but est de montrer que la logique TypeScript fonctionne bien dans l’application.

import './App.css'
import Counter from './components/Counter'
import Greeting from './components/Greeting'

function App() {
  return (
    <main style={{ padding: '2rem', fontFamily: 'sans-serif' }}>
      <h1>Conversion TypeScript</h1>
      <p>Voici les deux exemples transformés en TypeScript :</p>

      <section style={{ marginBottom: '1.5rem' }}>
        <h2>Code 01 - composant fonctionnel typé</h2>
        <Greeting name="Sophie" />
      </section>

      <section>
        <h2>Code 02 - composant de classe typé</h2>
        <Counter />
      </section>
    </main>
  )
}

export default App
