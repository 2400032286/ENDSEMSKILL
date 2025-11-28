import { useState } from "react";
import "./App.css";

function App() {
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const events = [
    {
      id: 1,
      title: "Tech Expo 2025",
      date: "10 Jan 2025",
      location: "Hyderabad",
      description: "Explore new innovations and futuristic technology."
    },
    {
      id: 2,
      title: "AI Conference",
      date: "25 Feb 2025",
      location: "Bangalore",
      description: "A deep dive into Artificial Intelligence and ML trends."
    },
    {
      id: 3,
      title: "Developer Meetup",
      date: "12 Mar 2025",
      location: "Chennai",
      description: "Meet developers, share knowledge and collaborate on projects."
    }
  ];

  const openModal = (event) => {
    setSelectedEvent(event);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedEvent(null);
  };

  return (
    <div className="container">

      <h1 className="heading">Event Portal</h1>

      <div className="event-grid">
        {events.map((event) => (
          <div
            key={event.id}
            className="event-card"
            onClick={() => openModal(event)}
          >
            <h3>{event.title}</h3>
            <p>{event.date}</p>
          </div>
        ))}
      </div>

      {/* Modal */}
      {isModalOpen && selectedEvent && (
        <div className="modal-overlay">
          <div className="modal-box">
            <h2>{selectedEvent.title}</h2>
            <p><strong>Date:</strong> {selectedEvent.date}</p>
            <p><strong>Location:</strong> {selectedEvent.location}</p>
            <p className="description">{selectedEvent.description}</p>

            <button className="close-btn" onClick={closeModal}>
              Close
            </button>
          </div>
        </div>
      )}

    </div>
  );
}

export default App;
