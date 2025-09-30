import * as UserService from '../../services/auth/user.service.js';

//register
export const register=async(req,res)=>{
     console.log("req.body:", req.body);
    try{
        const user=await UserService.registerUser(req.body);
        res.status(200).json({message:'User registered successfully',user})
    }catch(error){
        res.status(400).json({error:error.message})
    }
}

//login
export const login=async(req,res)=>{
    try{
        const {user,token}=await UserService.loginUser(req.body);
        res.status(200).json({message:'Login successfull',user,token})
    }catch(error){
        res.status(400).json({error:error.message})
    }
}