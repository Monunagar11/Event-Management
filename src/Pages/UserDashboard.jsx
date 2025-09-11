import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchMyEvents, fetchRSVPs } from "../Features/event/eventSlice";

function UserDashboard() {
  const dispatch = useDispatch();
  const { myEvents, events, loading } = useSelector((state) => state.events);
  const { user } = useSelector((state) => state.auth);

  useEffect(() => {
    dispatch(fetchMyEvents());
    dispatch(fetchRSVPs());
  }, [dispatch]);

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      {/* Header */}
      <header className="mb-6">
        <h1 className="text-3xl font-bold text-gray-800">
          Welcome {user?.name} 👋
        </h1>
        <p className="text-gray-600">Here’s your personalized dashboard</p>
      </header>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        <div className="bg-white shadow rounded-lg p-5">
          <h2 className="text-lg font-semibold text-gray-700">📅 My Events</h2>
          <p className="text-2xl font-bold text-blue-600">{myEvents.length}</p>
        </div>

        <div className="bg-white shadow rounded-lg p-5">
          <h2 className="text-lg font-semibold text-gray-700">✅ RSVPs</h2>
          <p className="text-2xl font-bold text-green-600">{events.length}</p>
        </div>

        <div className="bg-white shadow rounded-lg p-5">
          <h2 className="text-lg font-semibold text-gray-700">🎟️ Tickets</h2>
          <p className="text-2xl font-bold text-purple-600">
            {events.filter((e) => e.ticket).length}
          </p>
        </div>
      </div>

      {/* My RSVPs */}
      <div className="bg-white shadow rounded-lg p-6">
        <h2 className="text-xl font-bold text-gray-700 mb-4">My RSVPs</h2>
        {loading && <p>Loading...</p>}
        {!loading && events.length === 0 && (
          <p className="text-gray-500">You haven’t RSVP’d to any events yet.</p>
        )}
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-gray-100 text-left text-gray-600">
              <th className="p-2">Event</th>
              <th className="p-2">Date</th>
              <th className="p-2">Status</th>
            </tr>
          </thead>
          <tbody>
            {events.map((rsvp) => (
              <tr key={rsvp.id} className="border-t">
                <td className="p-2">{rsvp.title}</td>
                <td className="p-2">
                  {new Date(rsvp.date_time).toLocaleDateString()}
                </td>
                <td
                  className={`p-2 ${
                    rsvp.isAttending === "Yes"
                      ? "text-green-600"
                      : rsvp.isAttending === "Maybe"
                      ? "text-yellow-600"
                      : "text-red-600"
                  }`}
                >
                  {rsvp.isAttending}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default UserDashboard;
