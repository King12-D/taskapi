import * as z from "zod";
import dotenv from "dotenv";
import { envConfig } from "./config.schema.js";

dotenv.config();

//Ensure the env variables are loaded before the server can start
export const validateEnv = function () {
  try {
    envConfig.parse(process.env);
  } catch (err) {
    if (err instanceof z.ZodError) {
      const errBag = err.issues;

      for (const err of errBag) {
        console.error(
          `Config validation error: ${err.message} at ${err.path.join(".")}`
        );
      }
      throw err;
    }
  }
};

//Get a config value or throw an error if it doesn't exist
export const getEnvKey = function (key) {
  return process.env[key];
};

export const getOrThrowKey = function (key) {
  const value = getEnvKey(key);
  if (!value) {
    console.error(`Missing required config key: ${key}`);
  }
  return value;
};
