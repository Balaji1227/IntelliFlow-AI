const app = require("./app");
const connectDB = require("./database/db");

connectDB();

app.listen(5000, () => {
  console.log("Server running on port 5000");
});