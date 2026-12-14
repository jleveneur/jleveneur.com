import { pino } from "pino"

import { env } from "@/lib/env"

/**
 * JSON on stdout, which `docker compose logs` shows as it is.
 */
export const logger = pino({
  level: env.LOG_LEVEL,
  timestamp: pino.stdTimeFunctions.isoTime,
  formatters: {
    level: (label) => ({ level: label })
  }
})
