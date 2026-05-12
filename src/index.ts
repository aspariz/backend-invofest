import Express from "express";
import cors from "cors";

import eventRoutes from "./Routes/EventRoutes";
import { CategoryRoutes } from "./Routes/CategoryRoutes";

const app = Express();
const port = 3000;

app.use(cors());
app.use(Express.json());
    
app.get("/", (req, res) => {
    res.send("Hello, World!");
});

app.use("/events", eventRoutes);
app.use("/categories", CategoryRoutes);

app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});
