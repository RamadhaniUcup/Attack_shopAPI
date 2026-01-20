import express from "express" ;
import dotenv from "dotenv" ;
import categoryRoutes from "./routes/categoryRoutes.js";
import customerRoutes from "./routes/customerRoutes.js";
import ordersRoutes from "./routes/paymentRoutes.js";
import productRoutes from "./routes/productRoutes.js"





const app = express();
dotenv.config() ;

app.use(express.json());
app.use("/categories",categoryRoutes)
app.use("/customers",customerRoutes)
app.use("/orders",ordersRoutes)
app.use("/products",productRoutes)

app.listen(process.env.PORT, () => {
    console.log(`Server berjalan pada http://localhost:${process.env.PORT}`) ;
}) ;