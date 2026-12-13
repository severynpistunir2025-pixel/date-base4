const express = require("express");
const router = express.Router();
const locationController = require("../controllers/location.controller");

router.get("/locations", locationController.getAll);
router.get("/locations/:id/cars", locationController.getCars);
router.post("/locations", locationController.create);
router.put("/locations/:id", locationController.update);
router.delete("/locations/:id", locationController.delete);
router.get("/users/:id/cars", locationController.getUserCars);

module.exports = router;
