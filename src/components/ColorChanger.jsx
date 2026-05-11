import React, { Component } from 'react';

class ColorChanger extends Component {

  changeColor = (color) => {

    document.body.style.backgroundColor = color;
  }

  render() {

    return (

      <div className="box">

        <h1>Background Changer</h1>

        <button onClick={() => this.changeColor("lightblue")}>
          Blue
        </button>

        <button onClick={() => this.changeColor("lightgreen")}>
          Green
        </button>

        <button onClick={() => this.changeColor("white")}>
          Reset
        </button>

      </div>
    );
  }
}

export default ColorChanger;