const ShoppingCart = (props) => {
  return (
    <div>
      <h1>Shopping Cart</h1>
      <p>Items: {props.items}</p>
    </div>
  );
};

// Define default props
ShoppingCart.defaultProps = {
  items: 0
};
