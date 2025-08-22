const { createPost } = require("../controllers/postController")

const router = require("express").Router()

router.post("/post", createPost)

module.exports =router