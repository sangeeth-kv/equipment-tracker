import "dotenv/config";
import {z} from "zod";



const envSchema = z.object(
    {
        PORT: z.coerce.number().int().min(1).max(65535).default(5000),
        NODE_ENV: z.enum(['development', 'production', 'test']).default('development'),
        MONGO_URI: z.string(),
        CLIENT_URL: z.url(),
        SEED_USER_NAME:z.string(),
        SEED_USER_EMAIL:z.string(),
        SEED_USER_PASSWORD:z.string(),
        JWT_SECRET:z.string(),
        JWT_EXPIRES_IN:z.coerce.number().int().positive().default(3600),
        SEED_USER_2_NAME:z.string(),
        SEED_USER_2_EMAIL:z.string(),
        SEED_USER_2_PASSWORD:z.string(),
    }
)



const parsedEnv=envSchema.safeParse(process.env);

if (!parsedEnv.success) {
    console.error("Invalid environment variables:");
    console.error(z.flattenError(parsedEnv.error).fieldErrors);
    process.exit(1);
}

export const env=parsedEnv.data;