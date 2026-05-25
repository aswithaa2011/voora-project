import express from "express" 
import cors from "cors"
import dotenv from "dotenv"
import connectDb from "./config/db.js"
import apiRoutes from "./Routes/apiRoutes.js"
import errorHandler from "./middleware/errorHandler.js"
import { seedDatabase } from "./seeder.js"

dotenv.config()

const app = express()

// Connect to database and seed data
connectDb().then(() => {
  seedDatabase();
});

app.use(cors())
app.use(express.json())

// Mount routes
app.use("/api", apiRoutes)

// Error Handler Middleware
app.use(errorHandler);

const port = process.env.PORT || 5000

app.listen(port, () => {
  console.log(`server connected http://localhost:${port}`);
})

