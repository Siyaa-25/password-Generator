const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const Password = require("./models/password");

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect("mongodb://127.0.0.1:27017/passwordGeneratorDB")
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));

function generatePassword(length) {
  const chars =
    "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()";

  let password = "";

  for (let i = 0; i < length; i++) {
    password += chars.charAt(
      Math.floor(Math.random() * chars.length)
    );
  }

  return password;
}

app.get("/generate/:length", async (req, res) => {
  try {
    const length = parseInt(req.params.length);

    const password = generatePassword(length);

    const savedPassword = new Password({
      password,
    });

    await savedPassword.save();

    res.json({
      password,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

app.get("/passwords", async (req, res) => {
  const passwords = await Password.find().sort({ createdAt: -1 });
  res.json(passwords);
});

app.delete("/passwords/:id", async (req, res) => {
  await Password.findByIdAndDelete(req.params.id);

  res.json({
    message: "Password Deleted",
  });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
