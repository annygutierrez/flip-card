import React, { Component } from 'react';
import './Card.css';

class Card extends Component {

  state = {
    flipped: false,
    clicked: false,
    isHovered: false
  }

  flip() {
    this.setState((prevState, prevProps) => ({
        flipped: !prevState.flipped,
        clicked: true
      }));
  }

  handleHover = () => {
    this.setState((prevState, prevProps) => ({
      isHovered: !prevState.isHovered
    }), this.flip);
  }

  render() {
    let flippedCSS = this.state.flipped ? " Card-Back-Flip" : " Card-Front-Flip";
    if (!this.state.clicked) flippedCSS =  "";
    return (
      <div className="Card" onMouseEnter={this.handleHover} onMouseLeave={this.handleHover}>
        <div className={"Card-Front" + flippedCSS}>
          <h3>{this.props.title}</h3>
        </div>
        <div className={"Card-Back" + flippedCSS}>
          {this.props.children}
        </div>
      </div>
    );
  };
}

export default Card;
