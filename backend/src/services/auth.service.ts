import type { AuthRepository } from "../repositories/auth.repository.js";
import { AppError } from "../utils/AppError.js";
import bcrypt from "bcrypt";
import { generateToken } from "../utils/jwt.js";



export class AuthService{
    private readonly authRepo:AuthRepository;

    constructor(authRepo:AuthRepository){
        this.authRepo=authRepo;
    }

    async login(email:string,password:string){

        const user=await this.authRepo.findByEmail(email)

        if(!user){
            throw new AppError("Invalid credentials",401)
        }

        const validPassword=await bcrypt.compare(password,user.password)

        if(!validPassword){
            throw new AppError("invalid credentials",401);
        }

        const token=generateToken(String(user._id));

        return {token,user: {id: String(user._id),email: user.email,name: user.name,},};
    }

    async getCurrentUser(userId:string){

        const user=await this.authRepo.findById(userId);

        if(!user){
            throw new AppError("No user found",401)
        }
        
        return {id: String(user._id),email: user.email,name: user.name,};

    }
}