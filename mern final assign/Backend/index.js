const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
const PORT = 3001;

app.use(express.json());
app.use(cors());
mongoose.connect(
  "mongodb+srv://admin:admin123@cluster0.p8z6tkh.mongodb.net/movieapp?retryWrites=true&w=majority",
  {
    useNewUrlParser: true,
    useUnifiedTopology: true
  }
)


  .then(() => console.log("Connected to MongoDB"))
  .catch((error) => console.log("DB connection error:", error));
const blogSchema = new mongoose.Schema({
  title: String,
  category: String,
  image: String,
});

const BlogModel = mongoose.model("Blog", blogSchema);
app.post("/add", async (req, res) => {
  const { title, category, image } = req.body;

  try {
    const newBlog = new BlogModel({ title, category, image });
    await newBlog.save();
    res.status(201).json({ message: "Blog added successfully" });
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: "Something went wrong" });
  }
});
app.get("/get", async (req, res) => {
  try {
    const blogs = await BlogModel.find();
    res.json(blogs);
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: "Error fetching blogs" });
  }
});
app.delete("/delete/:id", async (req, res) => {
  try {
    await BlogModel.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: "Blog deleted successfully" });
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: "Error deleting blog" });
  }
});
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

