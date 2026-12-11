const express = require("express");
// router method 
const router = express.Router();



//Index route 
router.get("/", (req, res) => {
    res.send("Get For users");
}
);

// Show route
router.get("/:id", (req, res) => {
    res.send("get for show users");
});
// edit route

router.post("/", (req, res) => {
    res.send("POST for user id ");

});

router.delete("/:id", (req, res) => {
    res.send("Delete for user id")
});

module.exports = router;
