const mongoose = require("mongoose");
const dns = require("dns");
const app = require("./app");

// Use Google DNS so the "mongodb+srv" address can be found
dns.setServers(["8.8.8.8", "8.8.4.4"]);

// The port and connection string are read from environment variables
const port = process.env.PORT || 5000;
const uri = process.env.MONGO_URI;

// Connect to MongoDB
const databaseConnect = async () => {
  try {
    await mongoose.connect(uri);
    console.log("success");
  } catch (error) {
    console.log(error);
  }
};

databaseConnect();

app.listen(port, "0.0.0.0", () => {
  console.log(`Server running on port ${port}`);
});
