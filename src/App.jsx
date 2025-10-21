import React, { Component } from 'react'
import './App.css'

class App extends Component {
  constructor(props) {
    super(props)
    this.state = { count: 0 }

    // bind handlers so `this` refers to the instance when used as event handlers
    this.increment = this.increment.bind(this)
    this.decrement = this.decrement.bind(this)
  }

  increment() {
    this.setState(prev => ({ count: prev.count + 1 }))
  }

  decrement() {
    this.setState(prev => ({ count: prev.count - 1 }))
  }

  render() {
    return (
      <div >
        <h1>Counter App</h1>
        <div >Count: {this.state.count}</div>
        <div style={{margin: "10px"}}>
          <button onClick={this.increment}>Increment</button>
          <button onClick={this.decrement}>Decrement</button>
        </div>
      </div>
    )
  }
}

export default App

