import "dotenv/config";
import app from "./app";
import { connectDatabase } from "./src/config/db";
import { logger } from "../../../packages/logger/logger";
import { asyncHandler } from "../../../packages/ApiError/asyncHandler.js";



const PORT = process.env.PORT || 5000;

const startServer = async () => {
    try{
        await connectDatabase();
        app.listen(PORT, () => {
            logger.info(`Server is running: http://localhost:${PORT}`);
        });
    }catch(error){
        logger.error("Error starting server:", error);
    }
}

void startServer();