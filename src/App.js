import React, { Component } from "react";

class App extends Component {
  constructor(props) {
    super(props);

    this.state = {
      person: {
        fullName: "John Doe",
        bio: "I love coding React apps.",
        imgSrc: "https://images.pexels.com/photos/2876486/pexels-photo-2876486.png?_gl=1*fygh8e*_ga*NzIzMTAyMzMuMTc2NzA4NjM1NQ..*_ga_8JE65Q40S6*czE3NjcwODYzNTUkbzEkZzEkdDE3NjcwODYzNTckajU4JGwwJGgw",
        profession: "Full-Stack Developer",
      },
      shows: true,
      timeSinceMount: 0,
    };
  }

  // Runs after the component appears on screen
  componentDidMount() {
    this.interval = setInterval(() => {
      this.setState((prev) => ({
        timeSinceMount: prev.timeSinceMount + 1,
      }));
    }, 1000);
  }

  // Cleanup when component is removed
  componentWillUnmount() {
    clearInterval(this.interval);
  }

  toggleShow = () => {
    this.setState({ shows: !this.state.shows });
  };

  render() {
    const { person, shows, timeSinceMount } = this.state;

    return (
      <div style={{ textAlign: "center", padding: "20px" }}>
        <h1>Checkpoint React — Class Component</h1>

        <p>Component mounted for: <strong>{timeSinceMount}</strong> seconds</p>

        <button onClick={this.toggleShow}>
          {shows ? "Hide Profile" : "Show Profile"}
        </button>

        {shows && (
          <div style={{ marginTop: "20px" }}>
            <img src={person.imgSrc} alt="person" width="200" />
            <h2>{person.fullName}</h2>
            <h3>{person.profession}</h3>
            <p>{person.bio}</p>
          </div>
        )}
      </div>
    );
  }
}

export default App;
