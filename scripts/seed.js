
require("dotenv").config({
  path: require("path").resolve(__dirname, "../.env")
});

const mongoose = require("mongoose");
const User = require("../src/models/User");

(async () => {
  try {
    // Check MongoDB connection string
    if (!process.env.MONGODB_URI) {
      throw new Error("MONGODB_URI missing in .env file");
    }

    await mongoose.connect(process.env.MONGODB_URI);

    console.log("MongoDB Connected Successfully");

    const email = "admin@library.com";

    const existingAdmin = await User.findOne({ email });

    if (existingAdmin) {
      console.log("Seed admin already exists:", email);
    } else {
      await User.create({
        name: "Library Admin",
        email,
        password: "Admin12345",
        role: "Admin"
      });

      console.log("Seed admin created:", email);
      console.log("Password: Admin12345");
    }

  } catch (error) {
    console.error("Seed Error:", error.message);
    process.exitCode = 1;

  } finally {
    if (mongoose.connection.readyState !== 0) {
      await mongoose.disconnect();
    }
  }
})();
