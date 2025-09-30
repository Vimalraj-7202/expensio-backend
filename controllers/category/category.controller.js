import * as CategoryService from '../../services/category/category.service.js';

//createCategory
export const createNewCategory=async(req,res)=>{
    try{
    const category=await CategoryService.createCaetegory(req.body);
    console.log(category,'category');
    res.status(200).json({message:'Category created successfully',category})
}catch(error){
res.status(400).json({error:error.message})
}
}

//updateCategory
export const updateCategory=async(req,res)=>{
    try{
        const category=await CategoryService.updateCategory(req.params.id,req.body);
        if(!category) return res.status(400).json({message:'Category not found'});
        res.status(200).json({category,message:'Category updated successfully'})
    }catch(error){
        return res.status(500).json({error:error.message})
    }
}

//deleteCategory
export const deleteCategory=async(req,res)=>{
    try{
        const category=await CategoryService.deleteCategory(req.params.id);
        if(!category) return res.status(400).json({message:"Failed to delete category"});
        res.status(200).json('Category deleted successfully')
    }catch(error){
        res.status(500).json({error:error.message})
    }
}

//getAllCategory
export const getAllCategory=async(req,res)=>{
    try{
        const category=await CategoryService.getAllCategory();
        if(!category) return res.status(400).json("Failed to get all category")
        res.status(200).json(category)
    }catch(error){
        res.status(500).json({error:error.message})

    }
}

//getAllCategory ----->Final
export const getAllCategories=async(req,res)=>{
    try{
        const category=await CategoryService.getAllCategories();
         if(!category) return res.status(400).json("Failed to get all category")
        res.status(200).json(category)
    }catch(error){
     res.status(500).json({error:error.message})

    }
}