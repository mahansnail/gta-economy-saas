const express = require("express");
const router = express.Router();

const activityService = require("../services/activity.service");
const { createActivitySchema } = require("../validators/activity.validator");

router.post("/", async (req, res, next) => {
  try {
    const data = createActivitySchema.parse(req.body);

    const activity = await activityService.createActivity(data);

    res.status(201).json(activity);
  } catch (error) {
    next(error);
  }
});

module.exports = router;