/**
 * Logging utility for better debugging
 */

const LOG_LEVELS = {
  ERROR: "❌ ERROR",
  WARN: "⚠️  WARN",
  INFO: "ℹ️  INFO",
  SUCCESS: "✅ SUCCESS",
  DEBUG: "🔧 DEBUG",
};

const logger = {
  error: (message, data = null) => {
    console.error(LOG_LEVELS.ERROR, message);
    if (data) console.error("Details:", data);
  },

  warn: (message, data = null) => {
    console.warn(LOG_LEVELS.WARN, message);
    if (data) console.warn("Details:", data);
  },

  info: (message, data = null) => {
    console.log(LOG_LEVELS.INFO, message);
    if (data) console.log("Details:", data);
  },

  success: (message, data = null) => {
    console.log(LOG_LEVELS.SUCCESS, message);
    if (data) console.log("Details:", data);
  },

  debug: (message, data = null) => {
    if (process.env.DEBUG === "true") {
      console.log(LOG_LEVELS.DEBUG, message);
      if (data) console.log("Details:", JSON.stringify(data, null, 2));
    }
  },
};

module.exports = logger;
