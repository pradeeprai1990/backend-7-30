import SingleProduct from '@/app/components/product-component/SingleProduct';
import React from 'react'
import { getProducts } from '../../api-services/home.api';
import { getProductDetails } from '../../api-services/product.api';


export default async function ProductDetails(req) {
  
  let data = null
  let {pid}= await req.params
 
  let pdata=getProductDetails(pid)
  
  return (
    <>   
        {
            data ?
            <SingleProduct pdata={data} />
            :
            <div className='font-playfair text-7xl'>
                No Product Found
            </div>
        }     
                     
    </>
  )
}
