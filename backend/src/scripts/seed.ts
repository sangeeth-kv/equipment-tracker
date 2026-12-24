import bcrypt from "bcrypt";
import { UserModel } from "../models/user.model.js";
import { connectDB, disconnectDB } from "../config/database.js";
import { env } from "../config/env.js";

const seedUsers = async (): Promise<void> => {
    try {
        await connectDB();

        const users = [
            {
                name: env.SEED_USER_NAME,
                email: env.SEED_USER_EMAIL,
                password: env.SEED_USER_PASSWORD,
            },
            {
                name: env.SEED_USER_2_NAME,
                email: env.SEED_USER_2_EMAIL,
                password: env.SEED_USER_2_PASSWORD,
            },
        ];

        for (const user of users) {
            const existingUser = await UserModel.findOne({
                email: user.email,
            });

            if (existingUser) {
                console.log(`${user.email} already exists. Skipping.`);
                continue;
            }

            const hashedPassword = await bcrypt.hash(user.password, 12);

            await UserModel.create({
                name: user.name,
                email: user.email,
                password: hashedPassword,
            });

            console.log(`${user.email} created successfully.`);
        }
    } catch (error) {
        console.error("Seeding failed:", error);
        process.exitCode = 1;
    } finally {
        await disconnectDB();
    }
};

void seedUsers();