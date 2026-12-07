//This is the file that will create our connection pool
import pg from "pg";
import dotenv from "dotenv"
import chalk from "chalk";
dotenv.config();

//declare and initialize our connection pool
const { Pool } = pg

const pool = new Pool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    port: process.env.DB_PORT, //5432
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME
})

//successfull connection
pool.on("connect", () => {
    console.log(chalk.green("Connection Successful!"))
})

//if we get an error
pool.on("error", () => {
    console.log(chalk.red("Connection failed Error!!"))
})

export default pool