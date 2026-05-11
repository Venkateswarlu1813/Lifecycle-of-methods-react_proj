import React, { Component } from 'react';

class Clock extends Component {

  constructor() {

    super();

    this.state = {
      time: new Date().toLocaleTimeString()
    };
  }

  componentDidMount() {

    this.timer = setInterval(() => {

      this.setState({
        time: new Date().toLocaleTimeString()
      });

    }, 1000);
  }

  componentWillUnmount() {

    clearInterval(this.timer);

    console.log("Clock Removed");
  }

  render() {

    return (

      <div className="box">

        <h1>Digital Clock</h1>

        <h2>{this.state.time}</h2>

      </div>
    );
  }
}

export default Clock;   