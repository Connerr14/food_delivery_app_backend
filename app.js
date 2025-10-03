import express from 'express';

const app = express();

app.get("/", (req, res) => res.send("Food Delivery API Running"));

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Food Delivery API running on port ${PORT}`);
})