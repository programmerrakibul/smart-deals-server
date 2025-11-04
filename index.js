import express from "express";
import cors from "cors";
import { client } from "./db.js";
import { productRouter } from "./routes/productsRoutes.js";
import { bidsRouter } from "./routes/bidsRoutes.js";

const app = express();
const port = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

const run = async () => {
  try {
    await client.connect();

    app.use("/api/products", productRouter);
    app.use("/api/bids", bidsRouter);

    app.use((req, res) => {
      res.status(404).json({ code: 404, message: "Not Found" });
    });

    await client.db("admin").command({ ping: 1 });

    console.log(
      "Pinged your deployment. You successfully connected to MongoDB!"
    );

    app.listen(port, () => console.log("Server running in port: ", port));
  } finally {
    // await client.close()
  }
};

run().catch(console.dir);
