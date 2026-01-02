// EditNoteModal.js
import React, { useState, useEffect } from "react";
import "./dashboard.css";

const EditNoteModal = ({ isOpen, onClose, note, onUpdate }) => {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  // Pre-fill modal when note changes
  useEffect(() => {
    if (note) {
      setTitle(note.title);
      setContent(note.content);
    }
  }, [note]);

  if (!isOpen || !note) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (title.trim() === "" || content.trim() === "") {
      alert("Please fill in all fields!");
      return;
    }

    onUpdate({ ...note, title, content }); // pass updated note to parent
    onClose();
  };

  return (
    <div className="modal-overlay">
      <div className="modal">
        <h2>Edit Note</h2>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="modal-input"
          />
          <textarea
            placeholder="Content"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className="modal-textarea"
          />
          <div className="modal-buttons">
            <button type="submit" className="btn btn-add">
              Save Changes
            </button>
            <button
              type="button"
              className="btn btn-cancel"
              onClick={onClose}
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditNoteModal;
