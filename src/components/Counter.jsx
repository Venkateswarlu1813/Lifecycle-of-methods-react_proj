import React, { Component } from 'react';

class Counter extends Component {

  constructor() {
    super();

    this.state = {
      count: 0
    };

    console.log("Constructor Called");
  }

  componentDidMount() {
    console.log("Counter Mounted");
  }

  componentDidUpdate() {
    console.log("Counter Updated");
  }

  increment = () => {
    this.setState((prevState) => ({
      count: prevState.count + 1
    }));
  }

  decrement = () => {
    this.setState((prevState) => ({
      count: prevState.count - 1
    }));
  }

  render() {

    console.log("Render Called");

    return (
      <div className="box">

        <h2>Counter Component</h2>

        <h1>{this.state.count}</h1>

        <button onClick={this.increment}>
          Increment
        </button>

        <button onClick={this.decrement}>
          Decrement
        </button>

      </div>
    );
  }
}

export default Counter;