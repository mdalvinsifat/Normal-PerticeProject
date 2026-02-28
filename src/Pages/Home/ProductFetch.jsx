import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

const ProductFetch = () => {

    const [ data , setData] = useState([])

 
    const fetchProduct = async () => {
        try {
            const response = await fetch("https://dummyjson.com/products")
            const res = await response.json() 
            setData(res.products)
            console.log(res.products)
        } catch (error) {
            console.log(error)
        }
    }


    useEffect(() =>{
    fetchProduct()
},[])


    return (
        <div className='grid grid-cols-4 '>
            {
data.map( (item) =>(
<Link to={`/product-detelis/${item.id}`}>
  <div className='w-50 text-center border-1 p-4  mt-5 m-auto hover:bg-gray-600 hover:text-white' >
    <img src={item.images} alt="" />
    <h1> {item.title }</h1>
    
  </div>
</Link>
))

            }
        </div>
    );
};

export default ProductFetch;