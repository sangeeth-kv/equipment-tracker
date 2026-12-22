import type { Request, Response, NextFunction } from "express";
import { z } from "zod";

export const validate=(schema:z.ZodType,source:"body"|"params"|"query"="body")=>{

    return (req:Request,res:Response,next:NextFunction)=>{

        const val=schema.safeParse(req[source]);

        if(!val.success){
            const err=val.error.issues.map((iss)=>({
                field:iss.path.join(".")||source,
                msg:iss.message
            }))

            return res.status(400).json({success:false,message:"VALIDATION FAILED",err})
        }

        res.locals[source]=val.data;

        next()
    }

}