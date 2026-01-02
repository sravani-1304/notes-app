const router = require("express").Router();
const { getNotes, createNote, updateNote, deleteNote } = require("../controllers/noteController");
const auth = require("../middleware/authMiddleware");

router.get("/", auth, getNotes);
router.post("/", auth, createNote);
router.put("/:id", auth, updateNote);
router.delete("/:id", auth, deleteNote);

module.exports = router;
