const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

let lostItems = [];
let foundItems = [];

// ADD LOST
app.post("/addLost", (req, res) => {
    lostItems.push(req.body);
    res.json({ message: "Lost item saved" });
});

// ADD FOUND
app.post("/addFound", (req, res) => {

    const found = req.body;
    console.log("🔥 SAVED FOUND ITEM:", found); // ✅ CORRECT PLACE
    foundItems.push(found);

    const match = lostItems.find(item =>
        item.itemName.toLowerCase().includes(found.itemName.toLowerCase()) &&
        item.environment === found.environment
    );

    if(match){
        res.json({
            matchFound: true,
            message: "Owner exists"
        });
    } else {
        res.json({ matchFound: false });
    }
});

// MATCH FOR LOST PAGE
app.get("/matchLost", (req, res) => {

    const { name, environment } = req.query;

    const match = foundItems.find(item =>
        item.itemName.toLowerCase().includes(name.toLowerCase()) &&
        item.environment === environment
    );

    if(match){
        console.log("MATCH FOUND:", match); // 🔥 DEBUG

        res.json({ 
            match: match 
        });
    } else {
        res.json({ match: null });
    }
});

app.listen(3000, () => console.log("Server running"));