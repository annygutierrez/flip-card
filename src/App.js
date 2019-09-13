import React, { Component } from 'react';
import './App.css';
import Card from './components/Card/Card';

class App extends Component {

  state = {
    flipped: false,
    clicked: false,
    isHovered: false
  }

  flip() {
    this.setState({
      flipped: !this.state.flipped,
      clicked: true
    });
  }

  handleHover() {
    this.setState(prevState => ({
      isHovered: !prevState.isHovered
    }), this.flip);
  }

  render() {
    return (
      <div className="Cards">
        <Card title="Mallem">
          <p>
            Lorem ipsum dolor sit amet, consectetur adipisicing elit. Tempore dolores facilis perspiciatis. Excepturi temporibus laborum odio possimus error.
      </p>
        </Card>
        <Card title="Hbibi">
          <p>
            Pariatur repellat corporis itaque veniam officiis accusamus commodi consequuntur at, natus quia quod laudantium ea molestias facilis ullam. Veritatis, magnam expedita rem.
      </p>
        </Card>
        <Card title="Khorosho">
          <p>
            Maiores nihil velit provident rem sapiente dolores ullam, magnam sint enim et necessitatibus nobis amet labore modi, deserunt, tempore quisquam. Harum, perspiciatis.
      </p>
        </Card>
        <Card title="Hao Tian">
          <p>
            Porro, iure? Aspernatur quo vel quod, illo natus possimus inventore id tempora? Delectus facere magni a aliquid error, ex voluptate aliquam aut.
      </p>
        </Card>
        <Card title="Fisken">
          <p>
            Harum error quibusdam eveniet, qui obcaecati sunt. Minus facere consectetur nemo aliquam, assumenda rerum, a repudiandae? Provident ipsa similique recusandae impedit cum.
      </p>
        </Card>
        <Card title="Poydyom">
          <p>
            Magnam suscipit necessitatibus nisi asperiores, quis corporis voluptatem ut fugit eveniet blanditiis accusamus quam delectus amet debitis ea consequuntur veritatis. Numquam, suscipit.
      </p>
        </Card>
        <Card title="Kore">
          <p>
            Lorem ipsum dolor sit amet, consectetur adipisicing elit. Tempore dolores facilis perspiciatis. Excepturi temporibus laborum odio possimus error.
      </p>
        </Card>
        <Card title="Shihou">
          <p>
            Ipsa harum, non, possimus illo dolor commodi expedita officia amet. Nostrum laborum cum maxime distinctio perspiciatis ex architecto. Tenetur, alias perferendis dolores.
      </p>
        </Card>
        <Card title="Wallah">
          <p>
            Magnam suscipit necessitatibus nisi asperiores, quis corporis voluptatem ut fugit eveniet blanditiis accusamus quam delectus amet debitis ea consequuntur veritatis. Numquam, suscipit.
      </p>
        </Card>
        <Card title="Anate">
          <p>
            Porro, iure? Aspernatur quo vel quod, illo natus possimus inventore id tempora? Delectus facere magni a aliquid error, ex voluptate aliquam aut.
      </p>
        </Card>
      </div>
    );
  };
}

export default App;
