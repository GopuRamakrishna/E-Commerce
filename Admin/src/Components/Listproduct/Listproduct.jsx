import React, { useEffect, useState } from 'react';
import './Listproduct.css';
import cross from '../../assets/cart_cross_icon.png';

function Listproduct() {
  const [allproducts, setAllproducts] = useState([]);

  const fetchInfo = async () => {
    try {
      const res = await fetch('http://localhost:4000/allproducts');
      if (!res.ok) {
        throw new Error(`HTTP error! status: ${res.status}`);
      }
      const data = await res.json();
      setAllproducts(data);
    } catch (error) {
      console.error("Error fetching products:", error);
    }
  };

  // const removeProduct = (id) => {
  //   setAllproducts((prev) => prev.filter((product) => product.id !== id));
  // };
  const removeProduct=async(id)=>{
    await fetch('http://localhost:4000/removeproduct',{
      method:'POST',
      headers:{
        Accept:'application/json',
        'Content-Type':'application/json'
      },body:JSON.stringify({id:id})
    })
    await fetchInfo();
  }

  useEffect(() => {
    fetchInfo();
  }, []);

  return (
    <div className='listproduct'>
      <h1>All Products List</h1>
      <div className="listproduct-format-main">
        <p>Products</p>
        <p>Title</p>
        <p>Old Price</p>
        <p>New Price</p>
        <p>Category</p>
        <p>Remove</p>
      </div>

      <div className="listproduct-allproducts">
  <hr />
  {Array.isArray(allproducts) && allproducts.length > 0 ? (
    allproducts.map((prod, idx) => (
      <div key={idx} className="listproduct-format-main listproduct-format">
        <img
          src={prod.image || 'default-image-path.png'}
          className='listproduct-product-icon'
          alt={prod.name || "Product"}
        />
        <p>{prod.name}</p>
        <p>${prod.old_price}</p>
        <p>${prod.new_price}</p>
        <p>{prod.category}</p>
        <img
          src={cross}
          className='listproduct-remove-icon'
          alt="Remove"
          onClick={() => removeProduct(prod.id)}
        />
      </div>
    ))
  ) : (
    <p>No products found or data is not available</p>
  )}
</div>

    </div>
  );
}

export default Listproduct;
