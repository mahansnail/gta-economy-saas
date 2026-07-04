const playerRepository = require("../repositories/player.repository");

async function createPlayer(data) {
  return playerRepository.create(data);
}

async function getAllPlayers() {
  return playerRepository.findAll();
}

async function getPlayerBySteamHex(steamHex) {
  return playerRepository.findBySteamHex(steamHex);
}

async function updatePlayer(id, data) {
  return playerRepository.update(id, data);
}

module.exports = {
  createPlayer,
  getAllPlayers,
  getPlayerBySteamHex,
  updatePlayer,
};