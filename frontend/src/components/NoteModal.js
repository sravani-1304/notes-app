// AddNoteModal.js
import React, { useState } from "react";
import "./dashboard.css";

const AddNoteModal = ({ isOpen, onClose, onAdd }) => {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  if (!isOpen) return null; // Do not render if modal is closed

  const handleSubmit = (e) => {
    e.preventDefault();
    if (title.trim() === "" || content.trim() === "") {
      alert("Please fill in all fields!");
      return;
    }

    onAdd({ title, content }); // Pass new note to parent
    setTitle("");
    setContent("");
    onClose(); // Close modal after adding
  };

  return (
    <div className="modal-overlay">
      <div className="modal">
        <h2>Add New Note</h2>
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
              Add Note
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

export default AddNoteModal;
