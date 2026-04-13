import mongoose from "mongoose";

const orderSchema = mongoose.Schema({
    user:User,
    orderNumber:{
        type:String,
        required:true,
    },
    items:{
        type:String,
        required:true,
    },
    subTotal:{
        type:Number
    },
    tax:{
        type:Number
    },
    shippingCost:{
        type:Number
    },
      total:{
        type:Number
    },
    productStatus:{
        type:String,
        enum: ['pending', 'processing', 'shipped','delivered','cancelled']
    },
    paymentStatus:{
        type:String,
        required:true,
    },
    shippingAddress:{
        type:String,
        required:true,
    },
    createdAt,
})
 const Order = mongoose.model("Order",orderSchema)
 export default Order;