import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';

const ProductDetelis = () => {

    const [ data , setData] = useState([])

    const {id} = useParams()


    const fetchProductPer= async() =>{
        try {
            const response = await fetch(`https://dummyjson.com/products/${id}`)
            const res = await response.json()
            setData(res)
      
        } catch (error) {
            console.log(error)
        }
    }


    useEffect(() =>{
        fetchProductPer()
    },[])
    return (
        <div className='grid grid-cols-2 justify-center items-center'>

<img src={data.images} alt="" srcset="" className='w-100 m-auto' />

<div>
    <h1 className='text-3xl font-bold'>{data.title}</h1>
    <p>Price : ${data.price}</p>
    <p>Category : {data.category}</p>
    <p>sku : {data.sku}</p>
    <p>Stock : {data.stock}</p>
    <p>weight  : {data.weight}</p>

    <p> Descriptions : {data.description}</p>
    </div>
            
        </div>
    );
};

export default ProductDetelis;