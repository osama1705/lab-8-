
const express = require("express");
const app = express();

app.use(express.json());

const posts = [];
let nextId = 1;

app.post("/posts", (req, res) => {
    const post = {
        id: nextId++,
        title: req.body.title,
        content: req.body.content,
        comments: []
    };

    posts.push(post);

    console.log(posts);

    res.status(201);
    res.end();
});

app.get("/posts", (req, res) => {
    res.json(posts);
});

app.get("/posts/:id", (req, res) => {
    const id = Number(req.params.id);

    const post = posts.find(p => p.id === id);

    if (!post) {
        return res.status(404).json({
            message: "Post not found"
        });
    }

    res.json(post);
});

app.put("/posts/:id", (req, res) => {
    const id = Number(req.params.id);

    const post = posts.find(p => p.id === id);

    if (!post) {
        return res.status(404).json({
            message: "Post not found"
        });
    }

    post.title = req.body.title;
    post.content = req.body.content;

    res.json(post);
});

app.delete("/posts/:id", (req, res) => {
    const id = Number(req.params.id);

    const index = posts.findIndex(p => p.id === id);

    if (index === -1) {
        return res.status(404).json({
            message: "Post not found"
        });
    }

    posts.splice(index, 1);

    res.status(204).end();
});

app.post("/posts/:id/comments", (req, res) => {
    const id = Number(req.params.id);

    const post = posts.find(p => p.id === id);

    if (!post) {
        return res.status(404).json({
            message: "Post not found"
        });
    }

    const comment = {
        content: req.body.content
    };

    post.comments.push(comment);

    res.status(201).json(comment);
});

// 7. Get all comments of a post
app.get("/posts/:id/comments", (req, res) => {
    const id = Number(req.params.id);

    const post = posts.find(p => p.id === id);

    if (!post) {
        return res.status(404).json({
            message: "Post not found"
        });
    }

    res.json(post.comments);
});

app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});
