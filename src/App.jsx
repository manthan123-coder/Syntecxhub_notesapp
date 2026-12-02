import { useState, useEffect, useRef } from "react";
import { Pencil, Trash2 } from "lucide-react";
import "./App.css";

const themes = [
  { background: "#101827", card: "#243449", text: "#ffffff" },
  { background: "#20152e", card: "#39264f", text: "#ffffff" },
  { background: "#102c2b", card: "#1d4642", text: "#ffffff" },
  { background: "#29212a", card: "#493342", text: "#ffffff" },
  { background: "#17233d", card: "#293d61", text: "#ffffff" }
];

function App() {
  const [notes, setNotes] = useState(() => {
    return JSON.parse(localStorage.getItem("notes")) || [];
  });

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [themeIndex, setThemeIndex] = useState(0);
  const [editingId, setEditingId] = useState(null);

  const inputRef = useRef(null);

  // Change background theme every 10 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setThemeIndex((prev) => (prev + 1) % themes.length);
    }, 10000);

    return () => clearInterval(timer);
  }, []);

  // Save notes in localStorage
  useEffect(() => {
    localStorage.setItem("notes", JSON.stringify(notes));
  }, [notes]);

  const addNote = () => {
    if (!title.trim() || !description.trim()) {
      alert("Please enter title and description");
      return;
    }

    const newNote = {
      id: Date.now(),
      title: title,
      description: description,
      createdAt: new Date().toISOString()
    };

    setNotes([...notes, newNote]);

    setTitle("");
    setDescription("");

    inputRef.current?.focus();
  };

  const editNote = (note) => {
    setEditingId(note.id);
    setTitle(note.title);
    setDescription(note.description);
  };

  const saveNote = () => {
    setNotes(notes.map((note) =>
      note.id === editingId
        ? { ...note, title, description }
        : note
    ));

    setEditingId(null);
    setTitle("");
    setDescription("");
  };

  const deleteNote = (id) => {
    setNotes(notes.filter((note) => note.id !== id));
  };

  return (
    <div
      className="app"
      style={{
        backgroundColor: themes[themeIndex].background,
        color: themes[themeIndex].text
      }}
    >
      <div className="container">
        <h1>My Notes</h1>
        <p>Write and manage your notes easily.</p>

        <div className="note-form">
          <input
            ref={inputRef}
            type="text"
            placeholder="Enter note title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          <textarea
            placeholder="Write your note..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />

          <button onClick={editingId ? saveNote : addNote}>
            {editingId ? "Save Changes" : "Add New Note"}
          </button>
        </div>

        <div className="notes-grid">
          {notes.map((note) => (
            <div
              className="note-card"
              key={note.id}
              style={{
                backgroundColor: themes[themeIndex].card,
                color: themes[themeIndex].text
              }}
            >
              <div className="card-content">
                <p className="note-date">
                  Created: {new Date(note.createdAt).toLocaleDateString("en-IN", {
                    // weekday: "long",
                    day: "2-digit",
                    month: "short",
                    year: "numeric",
                    // time: "number"
                  })}
                  {" | "}
                  {new Date(note.createdAt).toLocaleTimeString("en-IN", {
                    hour: "2-digit",
                    minute: "2-digit",
                    // second: "2-digit",
                    hour12: true
                  })}
                </p>
                <h2>{note.title}</h2>
                <p>{note.description}</p>
              </div>

              <div className="note-buttons">
                <button onClick={() => editNote(note)}>✏️Edit</button>
                <div className="note-buttons1">
                  <button onClick={() => deleteNote(note.id)}>
                    <Trash2 size={15} /> Delete
                  </button>

                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;
