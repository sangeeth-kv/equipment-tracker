import { model, Schema, type InferSchemaType } from "mongoose";




const userSchema= new Schema(
    {
        email:{
            type:String,
            required:true,
            unique:true,
            lowercase:true,
            trim:true
        },
        name:{
            type:String,
            required:true,
            trim:true
        },
        password:{
            type:String,
            required:true,
            select:false
        }
    },{timestamps:true}
)

export type User = InferSchemaType<typeof userSchema>;
export const UserModel = model("User", userSchema);