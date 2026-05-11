import React, { Component } from 'react';

class Updating extends Component {

  constructor() {
    super();

    this.state = {
      name: "Venky"
    };
  }

  componentDidUpdate() {

    console.log("Component Updated");
  }

  changeName = () => {

    this.setState({
      name: "React Developer"
    });
  }

  render() {

    return (
      <div className="box">

        <h2>Updating Phase</h2>

        <h1>{this.state.name}</h1>

        <button onClick={this.changeName}>
          Change Name
        </button>

      </div>
    );
  }
}

export default Updating;