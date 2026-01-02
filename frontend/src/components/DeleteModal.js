// DeleteModal.js
import React from "react";
import "./dashboard.css";

const DeleteModal = ({ isOpen, onClose, onConfirm, noteTitle }) => {
  if (!isOpen) return null;

  return (
    <div className="modal-overlay">
      <div className="modal">
        <h2>Delete Note</h2>
        <p>Are you sure you want to delete "<strong>{noteTitle}</strong>"?</p>
        <div className="modal-buttons">
          <button className="btn btn-cancel" onClick={onClose}>
            Cancel
          </button>
          <button className="btn btn-delete" onClick={onConfirm}>
            Delete
          </button>
        </div>
      </div>
    </div>
  );
};

export default DeleteModal;
