import mongoose, { model, Schema, type InferSchemaType } from "mongoose";
import { EquipmentStatus } from "../constants/equipmentStatus.js";



const equipmentSchema = new Schema(
    {
        //name of the equipmnt
        name:{
            type:String,
            required:true,
            trim: true,
            minlength: 2,
            maxLength:100
        },
        

        type:{
            type:String,
            required:true
        },

        //status ofthe equipment
        status: {
            type: String,
            required: true,
            enum: Object.values(EquipmentStatus),
            default: EquipmentStatus.AVAILABLE
        }
    },
    {
        timestamps: true
    }
);

export type Equipment = InferSchemaType<typeof equipmentSchema>;
export const EquipmentModel = model("Equipment", equipmentSchema);
