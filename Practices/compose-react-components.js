class Fruits extends React.Component {
  constructor(props) {
    super(props);
  }
  render() {
    return (
      <div>
        <h2>Fruits:</h2>
        { /* Nesting NonCitrus and Citrus inside Fruits */ }
        <NonCitrus />
        <Citrus />
      </div>
    );
  }
}

class TypesOfFood extends React.Component {
  constructor(props) {
     super(props);
  }
  render() {
    return (
      <div>
        <h1>Types of Food:</h1>
        { /* Nesting Fruits inside TypesOfFood */ }
        <Fruits />
        <Vegetables />
      </div>
    );
  }
}
