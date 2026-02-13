import express from "express";

const app = express();
const port = 3000;

let posts = [];

app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));

app.set("view engine", "ejs");

/* HOME */
app.get("/", (req, res) => {
  res.render("index", { posts });
});

/* CREATE */
app.post("/create", (req, res) => {
  const newPost = {
    id: Date.now(),
    title: req.body.title,
    content: req.body.content,
  };

  posts.push(newPost);
  res.redirect("/");
});

/* DELETE */
app.post("/delete/:id", (req, res) => {
  const postId = Number(req.params.id);
  posts = posts.filter(post => post.id !== postId);
  res.redirect("/");
});

/* EDIT PAGE */
app.get("/edit/:id", (req, res) => {
  const postId = Number(req.params.id);
  const post = posts.find(p => p.id === postId);

  if (!post) return res.redirect("/");

  res.render("edit", { post });
});

/* UPDATE */
app.post("/edit/:id", (req, res) => {
  const postId = Number(req.params.id);
  const post = posts.find(p => p.id === postId);

  if (!post) return res.redirect("/");

  post.title = req.body.title;
  post.content = req.body.content;

  res.redirect("/");
});

app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});