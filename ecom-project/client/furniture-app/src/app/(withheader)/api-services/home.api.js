import axios from "axios"

let apiBaseUrl=process.env.NEXT_PUBLIC_APIBASEURL
let getProducts= ()=>{
    console.log(`${apiBaseUrl}home/product`);
    
    return axios.get(`${apiBaseUrl}home/product`)
    .then((res)=>res.data)
    //  .then((finalRes)=>finalRes.data)
 
}

let getSlider=()=>{
    // console.log(`${apiBaseUrl}home/product`);
    
    // return axios.get(`${apiBaseUrl}home/product`)
    // .then((res)=>res.data)
    //  .then((finalRes)=>finalRes.data)
 
}


export {getProducts,getSlider}