import bcrypt from "bcrypt";
import { UserModel } from "../models/user.model.js";
import { connectDB, disconnectDB } from "../config/database.js";
import { env } from "../config/env.js";


const seedUser = async (): Promise<void> => {
    try {
        await connectDB();

        // Check existing user
        const user=await UserModel.findOne({email: env.SEED_USER_EMAIL});

        // Return early if user exists
        if(user){
            console.log("user already exists in script.");
            return;
        }

        const hashedPassword = await bcrypt.hash(env.SEED_USER_PASSWORD,12);

        // Create user
        await UserModel.create({name:env.SEED_USER_NAME,email:env.SEED_USER_EMAIL,password:hashedPassword})

        // Log success
        console.log("USER CREATED")
    } catch (error) {
        console.error("Seeding failed", error);
        process.exitCode = 1;
    } finally {
        await disconnectDB();
    }
};

void seedUser();