require("dotenv").config();

const createApp = require("./app");
const db = require("./app/models");

const port = process.env.PORT || 4000;
const app = createApp();

db.sequelize.sync()
  .then(() => {
    console.log("Synced db.");
  })
  .catch((err) => {
    console.log("Failed to sync db: " + err.message);
  });

app.listen(port, () => {
  console.log(`Server is running on port ${port}.`);
});
