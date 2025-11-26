import { sum, multiply, divide, subtract } from 'yarn-link-math/utils.js'
import { Logger } from 'yarn-link-logger/logger.js'

const logger = new Logger()

logger.info(sum(10, 2))
logger.error(multiply(10, 2))
logger.log(divide(10, 2))
logger.warn(subtract(10, 2))
logger.debug('Debug message')
