import express from "express";
import fs from "fs";
const app =express.Router()
const readData=()=>{
    JSON.parse(fs.readFileSync("db.json","utf-8"))
}
const writeData=(data)=>{
    fs.writeFileSync("db.json",JSON.stringify(data,null,2))
}

//create product
app.post('/',(req,res)=>{
    const data =readData();
    const product ={id:Date.now(),...req.body};
    data.products.push(product);
    writeData(data);
    res.status(201).json(product)
})
export default app;