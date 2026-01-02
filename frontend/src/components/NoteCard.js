import React from "react";
import "./NoteCard.css";

const NoteCard = ({ note, onEdit, onDelete }) => {
  return (
    <div className="note-card">
      <h3 className="note-title">{note.title}</h3>

      <p className="note-content">{note.content}</p>

      <div className="note-footer">
        <span className="note-date">
          {new Date(note.createdAt).toLocaleDateString()}
        </span>

        <div className="note-actions">
          <button
            className="edit-btn"
            onClick={() => onEdit(note)}
          >
            ✏️ Edit
          </button>

          {/* Pass the whole note object for DeleteModal */}
          <button
            className="delete-btn"
            onClick={() => onDelete(note)}
          >
            🗑 Delete
          </button>
        </div>
      </div>
    </div>
  );
};

export default NoteCard;
