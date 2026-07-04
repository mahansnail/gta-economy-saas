const express = require("express");
const router = express.Router();

const vehicleFineService = require("../services/vehicleFine.service");
const { vehicleFineSchema } = require("../validators/vehicleFine.validator");

router.post("/", async (req, res, next) => {
  try {
    const data = vehicleFineSchema.parse(req.body);

    const result = await vehicleFineService.issueVehicleFine(data);

    res.status(201).json(result);
  } catch (error) {
    next(error);
  }
});

module.exports = router;