import { getPool } from "../../../../../packages/db/pool";
import { logger } from "../../../../../packages/logger/logger";

export const connectDatabase = async () => {
    await getPool().connect();
    logger.info("Database connection established.");
}



