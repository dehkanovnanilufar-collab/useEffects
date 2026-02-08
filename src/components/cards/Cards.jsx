import { useEffect,useState } from "react";
import "./Cards.css"
const Cards = () => {
  const [carts, setCarts] = useState([]);
  useEffect(() => {
    fetch("https://dummyjson.com/carts")
      .then(res => res.json())
      .then(data => setCarts(data.carts));
  }, []);
  return (
    <div className="carts">
      {carts.map((cart) =>
        cart.products.map(product => (
          <div className="card" key={product.id}>
            <div className="img">
              <img src={product.thumbnail} alt={product.title} />
            </div>
            <div className="info">
              <h4>{product.title}</h4>
              <p>Price: ${product.price}</p>
              <p>Qty: {product.quantity}</p>
              <b>Total: ${product.total}</b>
            </div>
          </div>
        ))
      )}
    </div>
  )
};

export default Cards;