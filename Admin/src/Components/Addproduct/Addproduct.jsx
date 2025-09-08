import React, { useState } from 'react'
import './Addproduct.css'
import upload from '../../assets/upload.png'
function Addproduct() {
    const [imag,setImage]=useState(false);
    const [productDetails,setProductDetails]=useState({
        name:"",
        image:"",
        category:"women",
        new_price:"",
        old_price:""
    })
    const imagehandler = (e) => {
        const file = e.target.files[0];
        setImage(file);
        console.log(file); // Logs the selected file object
    };
    
    const changeHandler=(e)=>{             //every time the page renders it send an event e as parameter
        setProductDetails({...productDetails,[e.target.name]:e.target.value});
    }
    // const add_product=async()=>{//check change handler function -> it changes only when the event occurred and doesn't change when the page renders
    //    console.log(productDetails);
    // //    let responseData;
    // //    let product=productDetails;

    // //    let formData=new FormData();
    // //    formData.append('product',image);
    // //    await fetch('http://localhost:4000/34')
    // await fetch('http://localhost:4000/addproduct',{
    //     method:"POST",
    //     headers:{
    //         Accept:'application/json',
    //         'Content-Type':'application/json',
    //     },body:JSON.stringify(productDetails)
    // }).then((res)=>res.json())
    // .then((data)=>{
    //     data.success?alert("product added"):alert("failed to add");
    // })
    // }
    const add_product = async () => {
        if (!productDetails.name || !imag) {
            alert("Please provide all details.");
            return;
        }
    
        let formData = new FormData();
        formData.append("image", imag);
        formData.append("name", productDetails.name);
        formData.append("category", productDetails.category);
        formData.append("new_price", productDetails.new_price);
        formData.append("old_price", productDetails.old_price);
    
        await fetch("http://localhost:4000/addproduct", {
            method: "POST",
            body: formData,
        })
            .then((res) => res.json())
            .then((data) => {
                data.success ? alert("Product added") : alert("Failed to add");
            });
    };
    
  return (
    <div className='addproduct'>
        <div className="addproduct-itemfield">

            <p>Product Title</p>
            <input value={productDetails.name} onChange={changeHandler} type="text" name="name" placeholder="Type here" />

        </div>
        <div className="addproduct-price">
            <div className="addproduct-itemfield">
                <p>Old_Price </p>
                <input value={productDetails.old_price} onChange={changeHandler} type="text" name="old_price" placeholder='type here' />
            </div>
            <div className="addproduct-itemfield">
                <p>New_Price </p>
                <input value={productDetails.new_price} onChange={changeHandler} type="text" name="new_price" placeholder='type here' />
            </div>
        </div>
        <div className="addproduct-field">
            <p>Product Category</p>
        <select value={productDetails.category} onChange={changeHandler} name="category" className='addproduct-selector'>
            <option value="women">Women</option>
            <option value="men">men</option>
            <option value="kids">kids</option>
        </select>
        </div>
        <div className="addproduct-itemfield">
            <label htmlFor="file-input">
            {/* <img src= ></img> */}
            <img src={imag ? URL.createObjectURL(imag):upload} className='addproduct-thimnail-img' alt="" />
            </label>
            <input onChange={imagehandler} type="file" name="image" id="file-input" hidden/>
        </div>
        <button onClick={()=>{add_product()}} className="addproduct-btn">
            ADD
        </button>
    </div>
  )
}

export default Addproduct