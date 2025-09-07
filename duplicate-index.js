const express = require("express");
const users = require("./MOCK_DATA (1).json");
const fs = require("fs");
const mongoose = require("mongoose");
const { type } = require("os");

const app = express();
const PORT = 8000;

// Connection
mongoose
  .connect("mongodb://127.0.0.1:27017/aman-soni")
  .then(() => console.log("Mongo is connected"))
  .catch((err) => console.log("Mongo error", err));

// Schema
const userSchema = new mongoose.Schema({
  firstName: {
    type: String,
    required: true,
  },
  lastName: {
    type: String,
  },
  email: {
    type: String,
    required: true,
    unique: true,
  },
  jobTitle: {
    type: String,
  },
  gender: {
    type: String,
  },
});

// Model
const User = mongoose.model("user", userSchema);

// Middleware - plugin
app.use(express.urlencoded({ extended: false }));

// app.use((req, res, next) => {
//   console.log("Hello from middleware-1");
//   next();
// });

app.use((req, res, next) => {
  fs.appendFile(
    "log.txt",
    `\n${Date.now()}: ${req.ip}: ${req.method}: ${req.path}`,
    (err, data) => {
      next();
    }
  );
});

// Routes
app.get("/users", (res, req0) => {
  // will render only users
  const html = `
    <ul>
        ${users.map((user) => `<li>${user.first_name}</li>`).join("")}
    </ul>
  `;
  res.send(html);
});

app.get("/api/users/:id", (req, res) => {
  // will render user with id-1
  const id = Number(req.params.id);
  const user = users.find((user) => user.id === id);
  return res.json(user);
});

app.get("/api/users", (req, res) => {
  return res.json(users);
});

// app.post("/api/users", (req, res) => {
//   // Todo - Create a new users
//   return res.json({ status: "pending" });
// });

app.patch("/api/users/:id", (req, res) => {
  // Todo - Edit the user with id 1
  return res.json({ status: "pending" });
});

app.delete("/api/users/:id", (req, res) => {
  // Todo - delete the user with id 1
  return res.json({ status: "pending" });
});

/*
If we have the same route at multiple places then we can merge like this -

app.route("api/users/:id")
  .get((req, res) => {
    const id = Number(req.params.id);
    const user = users.find((user) => user.id === id);
    return res.json(user);
  })
  .patch((req, res) => {})
  .delete((req, res) => {});
*/

// WE ARE DOING THIS IN THE POSTMAN AS IT WILL NOT PERFORM GOOD MAT BROWSER LOCAL HOST

// app.post("/api/users", (req, res) => {
//   const body = req.body;
//   users.push({ body, id: users.length });
//   fs.writeFile("./MOCK_DATA (1).json", JSON.stringify(users), (err, data) => {
//     return res.json({ status: "pending" });
//   });
// });


app.post("/api/users", async(req, res) => {
  const body = req.body;

  if (
    !body ||
    !body.firstName ||
    !body.lastName ||
    !body.email ||
    !body.jobTitle ||
    !body.gender
  ) {
    return res.status(200).json({ msg: "All fields are required" });
  }

  const result  = await User.create({
    firstName: body.first_name,
    lastName: body.lastName,
    email: body.email,
    gender: body.gender,
    jobTitle: body.jobTitle,

  });
  console.log("result")
  // Proceed with creating the user (e.g., saving to DB or file)
  // Example placeholder:
  return res.status(201).json({ msg: "User created successfully", user: body });
});


app.listen(PORT, () => console.log(`Server running at port 8000`));
