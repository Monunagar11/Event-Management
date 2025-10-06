import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { fetchMyEvents, deleteEvent } from "../Features/event/eventSlice";

function MyEvent() {
  const dispatch = useDispatch();
  const { myEvents, loading, error } = useSelector((state) => state.events);

  useEffect(() => {
    dispatch(fetchMyEvents());
  }, [dispatch]);

  return (
    <div className="m-5">
      <h1>My Events</h1>
      <p>Manage and view all your created events here.</p>

      <div className="overflow-x-auto bg-white shadow-lg rounded-lg p-4">
        <h2 className="text-xl font-bold text-gray-800 mb-4">My Events</h2>

        {loading && <p className="text-gray-500">Loading events...</p>}
        {error && <p className="text-red-500">{error}</p>}

        {!loading && myEvents.length === 0 && (
          <p className="text-gray-500">You haven’t created any events yet.</p>
        )}

        {!loading && myEvents.length > 0 && (
          <table className="w-full table-auto border-collapse">
            <thead>
              <tr className="bg-gray-100 text-gray-700">
                <th className="px-4 py-2 text-left">Event Title</th>
                <th className="px-4 py-2">Date</th>
                <th className="px-4 py-2">Location</th>
                <th className="px-4 py-2">RSVPs</th>
                <th className="px-4 py-2">Actions</th>
              </tr>
            </thead>
            <tbody>
              {myEvents.map((event) => (
                <tr key={event.id} className="border-b hover:bg-gray-50 transition">
                  <td className="px-4 py-2 font-medium text-gray-800">{event.title}</td>
                  <td className="px-4 py-2">
                    {event.date
                      ? (new Date(event.date).toLocaleDateString() + "/" + new Date(event.date).toLocaleTimeString()) 
                      : "N/A"}
                  </td>
                  <td className="px-4 py-2">{event.location}</td>
                  <td className="px-4 py-2 text-center">{event.rsvp_count || 0}</td>
                  <td className="px-4 py-2 flex space-x-2 justify-center">
                    <Link
                      to={`/events/${event.id}`}
                      className="px-3 py-1 bg-blue-500 text-white text-sm rounded hover:bg-blue-600"
                    >
                      View
                    </Link>
                    <Link
                      to={`/updateevent/${event.id}`}
                      className="px-3 py-1 bg-yellow-500 text-white text-sm rounded hover:bg-yellow-600"
                    >
                      Edit
                    </Link>
                    <button
                      onClick={() => dispatch(deleteEvent(event.id))}
                      className="px-3 py-1 bg-red-500 text-white text-sm rounded hover:bg-red-600"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

export default MyEvent;
