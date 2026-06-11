// Étape 1 : typer l’état du composant de classe.
// Le compteur stocke un nombre entier dans la propriété count.

import { Component } from 'react'

interface CounterState {
  count: number
}

// Étape 2 : convertir la classe en TypeScript avec un état typé.
// On utilise Component<{}, CounterState> pour indiquer les props et l’état.
class Counter extends Component<Record<string, never>, CounterState> {
  state: CounterState = {
    count: 0,
  }

  increment = (): void => {
    this.setState((prevState) => ({
      count: prevState.count + 1,
    }))
  }

  render() {
    return (
      <section>
        <p>Count : {this.state.count}</p>
        <button type="button" onClick={this.increment}>
          Increment
        </button>
      </section>
    )
  }
}

export default Counter
