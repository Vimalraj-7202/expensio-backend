import Budget from "../../models/budget/budget.model.js";

//create budget
export const createBudget=async(payload)=>{
    const {year,month,amount}=payload;
    if(!year||!month||!amount){
        throw new Error('Missing required fields');
    }
    const newBudget=await Budget.create({month,year,amount});
    return newBudget;
}

//update budget
export const updateBudget=async(id,updatedData)=>{
  try{
    return await Budget.findByIdAndUpdate(id,updatedData,{new:true})
  }catch(error){
    throw new Error(`Error in updating budget:${error.message}`)
  }
}

//delete budget
export const deleteBudget=async(id)=>{
  try{
    return await Budget.findByIdAndDelete(id);
  }catch(error){
    throw new Error(`Error in deleting Budget:${error.message}`)
  }
}

//getAllBudget
export const getAllBudget = async () => {
  const budget = await Budget.find({}); 
  const monthOrder = [
  "January","February","March","April","May","June","July","August","September","October","November","December"];

  budget.sort((a, b) => {
    return monthOrder.indexOf(a.month) - monthOrder.indexOf(b.month);
  });
  return budget;
};

 
