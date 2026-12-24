import { UserModel } from "../models/user.model.js";



export class AuthRepository{
    

    async findById(id:string){
        return UserModel.findById(id).lean();
    }

    async findByEmail(email:string){
        return UserModel.findOne({ email }).select("+password").lean()
    }


}