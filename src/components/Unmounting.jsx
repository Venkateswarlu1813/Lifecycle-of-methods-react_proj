import React, { Component } from 'react';

class Unmounting extends Component {

  constructor() {
    super();

    this.state = {
      show: true
    };
  }

  removeComponent = () => {

    this.setState({
      show: false
    });
  }

  render() {

    return (
      <div className="box">

        <h2>Unmounting Phase</h2>

        {
          this.state.show && <Child />
        }

        <button onClick={this.removeComponent}>
          Remove Component
        </button>

      </div>
    );
  }
}

class Child extends Component {

  componentWillUnmount() {

    console.log("Child Component Unmounted");
  }

  render() {

    return (
      <h3>Child Component</h3>
    );
  }
}

export default Unmounting;