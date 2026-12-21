import "dotenv/config";
import {z} from "zod";



const envSchema = z.object(
    {
        PORT: z.coerce.number().int().min(1).max(65535).default(5000),
        NODE_ENV: z.enum(['development', 'production', 'test']).default('development'),
        MONGO_URI: z.string(),
        CLIENT_URL: z.url(),
    }
)

console.log(envSchema)

const parsedEnv=envSchema.safeParse(process.env);

if (!parsedEnv.success) {
    console.error("Invalid environment variables:");
    console.error(z.flattenError(parsedEnv.error).fieldErrors);
    process.exit(1);
}

export const env=parsedEnv.data;