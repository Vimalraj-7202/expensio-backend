import mongoose from "mongoose";

const categoryschema=new mongoose.Schema({
    category:{
        type:String,
        required:true
    },
    limit:{
        type:Number,
        required:true
    }
},{timestamps:true});

const Category=mongoose.model("category",categoryschema);
export default Category;
