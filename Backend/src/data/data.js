const path = require("path");
const fs = require("fs");

const fileDir = path.join(__dirname, "./users.json");

const loadData = async () => {
  const data = JSON.parse(fs.readFileSync(fileDir, "utf8"));
  return data;
};

const saveData = () => {};

module.exports = {
  loadData,
  saveData,
};
