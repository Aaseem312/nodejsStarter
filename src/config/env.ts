import dotenv from "dotenv";
import path from "path";

// Load environment variables from .env file
dotenv.config({ path: path.resolve(process.cwd(), '.env') });

const requiredEnvVars = [
  "JWT_SECRET",
  "JWT_EXPIRES_IN",
  "SECRET_KEY",
  "VECTOR_KEY",
  "SMS_API_KEY",
  "MYSQL_DB",
  "MYSQL_USER",
  "MYSQL_PASSWORD",
  "MYSQL_HOST",
] as const;

// Validate required environment variables
const missingEnvVars = requiredEnvVars.filter((envVar) => !process.env[envVar]);

if (missingEnvVars.length > 0) {
  throw new Error(
    `Missing required environment variables: ${missingEnvVars.join(", ")}`
  );
}

// Export validated environment variables
export const env = {
  jwt: {
    secret: process.env.JWT_SECRET as string,
    expiresIn: process.env.JWT_EXPIRES_IN as string,
  },
  encryption: {
    secretKey: process.env.SECRET_KEY as string,
    vectorKey: process.env.VECTOR_KEY as string,
  },
  sms: {
    apiKey: process.env.SMS_API_KEY as string,
  },
  database: {
    name: process.env.MYSQL_DB as string,
    user: process.env.MYSQL_USER as string,
    password: process.env.MYSQL_PASSWORD as string,
    host: process.env.MYSQL_HOST as string,
  },
} as const;
