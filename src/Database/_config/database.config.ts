import {registerAs} from "@nestjs/config";

export default registerAs("database", () => ({
    DATABASE_URL : process.env.DATABASE_URL,
    PORT : process.env.PORT,
    DEBUG : process.env.DEBUG || true,
    LOG_LEVEL : process.env.LOG_LEVEL || 'debug'
}));
