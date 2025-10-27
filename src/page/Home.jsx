import React, { useEffect, useState } from "react";
import axios from "axios";
import './home.css'
import { Link } from "react-router-dom";
function Products()
 {
  const [state, setState] = useState([]);

  async function Hai() {

    let dat = await axios.get("https://fakestoreapi.com/products");
    console.log(",,,,,,,", dat.data);
    setState(dat.data);


  }
  useEffect(() => {
    Hai();
  }, []);

  console.log(state);

  return (
    <div>
      <h1 className="headone" >ITEMS</h1>
      <div className="mainone" >

        {state?.map((li) => (
          <Link to={`/first/${li.id}`} >
            <div>


              <h1>{li.id}</h1>
              <img className="imgone" src={li.image} alt="" />
              <h3>{li.title}</h3>
              {/* <h3>price--{li.price}</h3> */}

              {/* <h3>category---   {li.description}</h3> */}
            </div>
          </Link>

        ))}
      </div>

    </div>
  );
}

export default Products;





















