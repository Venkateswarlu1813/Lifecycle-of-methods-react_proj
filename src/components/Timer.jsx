import React, { Component } from 'react';

class Timer extends Component {

  constructor() {
    super();

    this.state = {
      time: 0
    };
  }

  componentDidMount() {

    console.log("Timer Mounted");

    this.interval = setInterval(() => {

      this.setState((prevState) => ({
        time: prevState.time + 1
      }));

    }, 1000);
  }

  componentWillUnmount() {

    clearInterval(this.interval);

    console.log("Timer Unmounted");
  }

  render() {

    return (
      <div className="box">

        <h2>Timer Component</h2>

        <h1>{this.state.time} sec</h1>

      </div>
    );
  }
}

export default Timer;