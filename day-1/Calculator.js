let addData=(num1,num2)=>{
    return num1+num2
}

let minData=(num1,num2)=>{
    return num1-num2
}

let mulData=(num1,num2)=>{
    return num1*num2
}
let divData=(num1,num2)=>{
    return num1/num2
}



// export default addData  package.json type="module"
// package.json type="commonjs"
// module.exports=addData //Def Export

module.exports={addData,minData,mulData,divData} //named export