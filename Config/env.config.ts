import dontenv from "dotenv";
dontenv.config();
export const envConfig = {
  baseUrl: process.env.ORANGE_HRM_BASE_URL ?? '',
  username: process.env.ORANGE_HRM_USERNAME ?? '',
  password: process.env.ORANGE_HRM_PASSWORD ?? '',
  
};