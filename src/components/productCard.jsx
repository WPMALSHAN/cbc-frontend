
import "./productCard.css";

export default function ProductCard (props) {

    console.log(props);

  return (
    <div className="product-card">
     

      <h2 className="product-name">{props.name}</h2>

      <p className="product-Description">{props.description}</p>

      <img src={props.image}/>
      <p className="product-price">${props.price}</p>      
      <button className="add-to-cart-button">Add to Cart</button>
    
    </div>
  );
}

