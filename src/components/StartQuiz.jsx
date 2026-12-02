import React, { Component } from 'react'

export default class StartQuiz extends Component {
  render() {
    return (
      <div>
        <h1>{this.props.name}</h1>
        <p>{this.props.description}</p>
        <button>Start</button>
      </div>
    )
  }
}
