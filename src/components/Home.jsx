import { useState, useEffect } from "react";
import axios from "axios";
import "./Home.css"
function Home() {
  const [products, setProducts] = useState([]);
  const fetchProducts = async () => {
    const url = "http://localhost:5001/api/store";
    const res = await axios.get(url);
    setProducts(res.data);
  };
  useEffect(() => {
    fetchProducts();
  }, []);

  return (
    <div className="row">
      {products.map((product) => (
        <div className="box">
          <img src={`http://localhost:5001${product.imageUrl}`} width={300} alt="" />
          <h3>{product.name}</h3>
          <p>{product.desc}</p>
          <h4>{product.price}</h4>
          <p><button>Add to Cart</button></p>
        </div>
      ))}
    </div>
  );
}
export default Home;
