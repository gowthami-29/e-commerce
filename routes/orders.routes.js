import express from "express";
import fs from "fs";
const app =express.Router()
const readData=()=>{
    JSON.parse(fs.readFileSync("db.json","utf-8"))
}
const writeData=(data)=>{
    fs.writeFileSync("db.json",JSON.stringify(data,null,2))
}
//create order
app.post('/',(req,res)=>{
    const {productId,quantity}=req.body;
    const data=readData();
    const product =data.products.find(p=>p.id===productId);
    if(!product){
        return res.status(404).json({message:"product not found"})
    }
    if (product.stock===0 || quantity > product.stock)
    {
        return res.status(400).json({message:"Insufficient stock"})
    }
    const order ={
        id:Date.now(),
        productId,
        quantity,
        totalAmount:product.price * quantity,
        status:"placed",
        createdAt:new Date().toISOString().slice(0,10)
    }
    product.stock -=quantity;
    data.orders.push(order);
    writeData(data)
    res.status(201).json(order)
});
app.get('/',(req,res)=>{
    const data =readData();
    res.status(200).json(data.orders)
})
app.delete("/:orderId",(req,res)=>{
    const data=readData()
    const order=data.orders.find(o=>o.id==req.params.orderId)
    if (!order){
        return res.status(404).json({message:"order not found"})
    }
    const today=new Da
})