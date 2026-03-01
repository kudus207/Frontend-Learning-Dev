// Change code below this line
class MyComponent extends React.Component {
  constructor(props) {
    super(props);
  }

  render() {
    return (
      <div>
        <h1>My First React Component!</h1>
      </div>
    );
  }
}

// Render the MyComponent to the DOM
ReactDOM.render(<MyComponent />, document.getElementById('challenge-node'));
