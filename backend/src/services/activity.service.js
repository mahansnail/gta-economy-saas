const activityRepository = require("../repositories/activity.repository");

async function createActivity(data) {
  return activityRepository.create(data);
}

module.exports = {
  createActivity,
};