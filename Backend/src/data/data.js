const path = require("path");
const fs = require("fs");

const fileDir = path.join(__dirname, "./users.json");

const loadData = () => {
  const data = JSON.parse(fs.readFileSync(fileDir, "utf8"));
  return data;
};

const saveData = (users) => {
  const jsonData = JSON.stringify(users, null, 2);
  fs.writeFileSync(fileDir, jsonData, "utf8");
  return true;
};

module.exports = {
  loadData,
  saveData,
};
