const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// ================= DATABASE =================
mongoose.connect("mongodb://127.0.0.1:27017/lms_db")
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.error(err));

// ================= SCHEMAS =================

// USER (Register + Login)
const UserSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true },
  pin: String
});

// COURSE
const CourseSchema = new mongoose.Schema({
  slug: String,
  name: String,
  difficulty: String,
  duration: String,
  description: String,
  modules: [
    {
      id: String,
      title: String,
      video: { type: Object, default: null }
    }
  ]
});

// PROGRESS
const ProgressSchema = new mongoose.Schema({
  userId: String,
  courseId: String,
  watchedDuration: Number,
  completed: Boolean
});

// ================= MODELS =================
const User = mongoose.model("User", UserSchema);
const Course = mongoose.model("Course", CourseSchema);
const Progress = mongoose.model("Progress", ProgressSchema);

// ================= ROUTES =================

/* -------- GET COURSES -------- */
app.get("/api/courses", async (req, res) => {
  try {
    const courses = await Course.find();
    res.json({ courses });
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch courses" });
  }
});

/* -------- REGISTER -------- */
app.post("/api/register", async (req, res) => {
  try {
    const { name, email, pin } = req.body;
    const user = new User({ name, email, pin });
    await user.save();
    res.json({ message: "Registration successful" });
  } catch (err) {
    res.status(400).json({ message: "User already exists" });
  }
});

/* -------- LOGIN -------- */
app.post("/api/login", async (req, res) => {
  const { email, pin } = req.body;
  const user = await User.findOne({ email, pin });

  if (!user) {
    return res.json({ message: "Invalid credentials" });
  }

  res.json({ userId: user._id });
});

/* -------- ADD / GET VIDEOS -------- */

// Add video (optional – can be done once)
app.post("/api/videos", async (req, res) => {
  const video = new Course(req.body);
  await video.save();
  res.json({ message: "Video added" });
});

// Get all videos
app.get("/api/videos", async (req, res) => {
  const videos = await Course.find();
  res.json(videos);
});

/* -------- SAVE PROGRESS -------- */
app.post("/api/progress", async (req, res) => {
  const { userId, courseId } = req.body;

  // overwrite progress if already exists
  await Progress.findOneAndUpdate(
    { userId, courseId },
    req.body,
    { upsert: true }
  );

  res.json({ message: "Progress saved" });
});

/* -------- GET USER PROGRESS -------- */
app.get("/api/progress/:userId", async (req, res) => {
  const progress = await Progress.find({ userId: req.params.userId });
  res.json(progress);
});

// ================= START SERVER =================
app.listen(5000, () => {
  console.log("Server running at http://localhost:5000");
});
