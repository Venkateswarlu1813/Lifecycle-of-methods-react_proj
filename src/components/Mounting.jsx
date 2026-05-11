import React, { Component } from 'react';

class Mounting extends Component {

  componentDidMount() {

    console.log("Mounting Component Mounted");

    document.title = "Lifecycle Methods";
  }

  render() {

    return (
      <div className="box">

        <h2>Mounting Phase</h2>

        <p>
          Check console for mounting lifecycle.
        </p>

      </div>
    );
  }
}

export default Mounting;