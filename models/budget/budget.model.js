import mongoose from "mongoose";

const budgetSchema=new mongoose.Schema({
    month:{
        type:String,
        required:true
    },
    year:{
        type:String,
        required:true
    },
    amount:{  //total amount for per month
        type:Number,
        required:true
    }
},{timestamps:false})

const Budget=mongoose.model('Budget',budgetSchema);
export default Budget;