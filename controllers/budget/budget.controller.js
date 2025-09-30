import * as BudgetService from '../../services/budget/budget.service.js';

//create budget
export const createBudget=async(req,res)=>{
    try{
        const budget=await BudgetService.createBudget(req.body);
        console.log(budget,'budget');
        res.status(200).json({message:'Budget created successfully',budget})
    }catch(error){
        res.status(400).json({error:error.message})
    }
}

//updateBudget
export const updateBudget=async(req,res)=>{
  try{
    const budget=await BudgetService.updateBudget(req.params.id,req.body);
    if(!budget) return res.status(400).json({message:'Budget not found'});
    res.status(200).json(budget);
  }catch(error){
    res.status(500).json({error:error.message})
  }
}

//deleteBudget
export const deleteBudget=async(req,res)=>{
  try{
    const budget=await BudgetService.deleteBudget(req.params.id);
    if(!budget) return res.status(404).json({message:'Budget not found'})
      res.status(200).json({message:'Budget deleted successfully'})
  }catch(error){
    res.status(500).json({error:error.message})
  }
}
 
//getAllBudget
export const getAllBudget = async (req, res) => {
  try {
    const budget = await BudgetService.getAllBudget(); 
    res.status(200).json({
      success: true,
      data:budget,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

