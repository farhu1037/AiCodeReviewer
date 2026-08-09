import dotenv from "dotenv";
dotenv.config();


if(!process.env.PORT || !process.env.MONGO_URI){
  throw new Error("Missing required environment variables");
}

const config = {
  PORT: process.env.PORT ,
  MONGO_URI: process.env.MONGO_URI ,
};

export default config;