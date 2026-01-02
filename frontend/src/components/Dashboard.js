import React, { useEffect, useState } from "react";
import "./dashboard.css";
import NoteCard from "./NoteCard";
import api from "../services/api";
import AddNoteModal from "./NoteModal";
import EditNoteModal from "./EditNoteModal";
import DeleteModal from "./DeleteModal";

const Dashboard = ({ logout }) => {
  // ✅ States
  const [notes, setNotes] = useState([]);
  const [search, setSearch] = useState("");
  const [addModalOpen, setAddModalOpen] = useState(false);
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [currentNote, setCurrentNote] = useState(null); // for editing
  const [noteToDelete, setNoteToDelete] = useState(null); // for deleting

  // ✅ Fetch notes
  const fetchNotes = async () => {
    try {
      const res = await api.get("/notes");
      setNotes(res.data);
    } catch (err) {
      console.error("Error fetching notes", err);
    }
  };

  useEffect(() => {
    fetchNotes();
  }, []);

  // ✅ Add note
  const handleAddNote = async (newNote) => {
    try {
      const res = await api.post("/notes", newNote);
      setNotes([res.data, ...notes]);
    } catch (err) {
      console.error("Add note failed", err);
    }
  };

  // ✅ Open edit modal
  const handleEdit = (note) => {
    setCurrentNote(note);
    setEditModalOpen(true);
  };

  // ✅ Update note
  const handleUpdateNote = async (updatedNote) => {
    try {
      const res = await api.put(`/notes/${updatedNote._id}`, updatedNote);
      setNotes(notes.map((note) => (note._id === updatedNote._id ? res.data : note)));
    } catch (err) {
      console.error("Update failed", err);
    }
  };

  // ✅ Open delete modal
  const handleDeleteClick = (note) => {
    setNoteToDelete(note);
    setDeleteModalOpen(true);
  };

  // ✅ Confirm delete
  const handleDeleteConfirm = async () => {
    if (!noteToDelete) return;

    try {
      await api.delete(`/notes/${noteToDelete._id}`);
      setNotes(notes.filter((n) => n._id !== noteToDelete._id));
    } catch (err) {
      console.error("Delete failed", err);
    } finally {
      setDeleteModalOpen(false);
      setNoteToDelete(null);
    }
  };

  // ✅ Filtered notes for search
  const filteredNotes = notes.filter(
    (note) =>
      note.title.toLowerCase().includes(search.toLowerCase()) ||
      note.content.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="dashboard">
      {/* NAVBAR */}
      <header className="navbar">
        <div className="nav-left">
          <h2>📘 My Notes</h2>
        </div>
        <div className="nav-right">
          <button className="logout-btn" onClick={logout}>
            Logout
          </button>
        </div>
      </header>

      {/* SEARCH + ACTION */}
      <div className="top-bar">
        <input
          className="search-input"
          placeholder="🔍 Search notes..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <button className="add-btn" onClick={() => setAddModalOpen(true)}>
          ＋ New Note
        </button>
      </div>

      {/* NOTES */}
      {filteredNotes.length === 0 ? (
        <p className="empty-text">No notes yet. Create your first note ✨</p>
      ) : (
        <div className="notes-grid">
          {filteredNotes.map((note) => (
            <NoteCard
              key={note._id}
              note={note}
              onEdit={handleEdit}
              onDelete={() => handleDeleteClick(note)} // full note passed to DeleteModal
            />
          ))}
        </div>
      )}

      {/* MODALS */}
      <AddNoteModal
        isOpen={addModalOpen}
        onClose={() => setAddModalOpen(false)}
        onAdd={handleAddNote}
      />

      <EditNoteModal
        isOpen={editModalOpen}
        onClose={() => setEditModalOpen(false)}
        note={currentNote}
        onUpdate={handleUpdateNote}
      />

      <DeleteModal
        isOpen={deleteModalOpen}
        onClose={() => setDeleteModalOpen(false)}
        onConfirm={handleDeleteConfirm}
        noteTitle={noteToDelete?.title}
      />
    </div>
  );
};

export default Dashboard;
