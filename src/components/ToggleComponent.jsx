import React, { Component } from 'react';

class ToggleComponent extends Component {

  constructor() {

    super();

    this.state = {
      show: true
    };
  }

  toggleData = () => {

    this.setState((prevState) => ({
      show: !prevState.show
    }));
  }

  render() {

    return (

      <div className="box">

        <h1>Toggle Component</h1>

        <button onClick={this.toggleData}>
          Show / Hide
        </button>

        {
          this.state.show &&
          <h2>React Lifecycle Running</h2>
        }

      </div>
    );
  }
}

export default ToggleComponent;