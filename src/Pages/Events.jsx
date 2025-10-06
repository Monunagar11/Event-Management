import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchEvents } from "../Features/event/eventSlice";
import { Link } from "react-router-dom";

function Events() {
  const dispatch = useDispatch();
  const { events, loading, error } = useSelector((state) => state.events);

  useEffect(() => {
    dispatch(fetchEvents());
  }, [dispatch]);

  return (
    <div className="m-5">
      <h1>All Events</h1>
      <p>Browse and RSVP for events below.</p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
        {loading && <p className="text-gray-500">Loading events...</p>}
        {error && <p className="text-red-500">{error}</p>}

        {!loading &&
          events.length > 0 &&
          events.map((event) => (
            <div
              key={event.id}
              className="bg-white shadow-lg rounded-lg p-4 flex flex-col"
            >
              <h2 className="text-lg font-bold text-gray-800">{event.title}</h2>
              <p className="text-sm text-gray-500">
                {event.date
                      ? (new Date(event.date).toLocaleDateString() + "/" + new Date(event.date).toLocaleTimeString()) 
                      : "N/A"}
              </p>
              <p className="text-gray-600">{event.location}</p>
              <p className="mt-2 text-gray-700 text-sm line-clamp-3">
                {event.description}
              </p>
              <Link
                to={`/rsvp/${event.id}`}
                className="mt-3 px-3 py-1 bg-blue-500 text-white text-sm rounded hover:bg-blue-600 self-start"
              >
                View Event
              </Link>
            </div>
          ))}
      </div>
    </div>
  );
}

export default Events;
