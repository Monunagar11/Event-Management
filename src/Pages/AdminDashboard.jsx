import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchMyEvents } from "../Features/event/eventSlice";

function AdminDashboard() {
  const dispatch = useDispatch();
  const { myEvents, loading } = useSelector((state) => state.events);
  const { user } = useSelector((state) => state.auth);

  useEffect(() => {
    dispatch(fetchMyEvents());
  }, [dispatch]);

  const totalRevenue = myEvents.reduce(
    (sum, e) => sum + e.rsvp_count * e.price,
    0
  );

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      {/* Header */}
      <header className="mb-6">
        <h1 className="text-3xl font-bold text-gray-800">
          Host Dashboard 🎤 – {user?.name}
        </h1>
        <p className="text-gray-600">
          Manage events, RSVPs, and check your earnings
        </p>
      </header>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        <div className="bg-white shadow rounded-lg p-5">
          <h2 className="text-lg font-semibold text-gray-700">📅 Events</h2>
          <p className="text-2xl font-bold text-blue-600">{myEvents.length}</p>
        </div>

        <div className="bg-white shadow rounded-lg p-5">
          <h2 className="text-lg font-semibold text-gray-700">👥 RSVPs</h2>
          <p className="text-2xl font-bold text-green-600">
            {myEvents.reduce((sum, e) => sum + (e.rsvp_count || 0), 0)}
          </p>
        </div>

        <div className="bg-white shadow rounded-lg p-5">
          <h2 className="text-lg font-semibold text-gray-700">💰 Revenue</h2>
          <p className="text-2xl font-bold text-purple-600">₹{totalRevenue}</p>
        </div>
      </div>

      {/* Events List */}
      <div className="bg-white shadow rounded-lg p-6">
        <h2 className="text-xl font-bold text-gray-700 mb-4">
          My Events Overview
        </h2>
        {loading && <p>Loading...</p>}
        {!loading && myEvents.length === 0 && (
          <p className="text-gray-500">You haven’t created any events yet.</p>
        )}
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-gray-100 text-left text-gray-600">
              <th className="p-2">Event</th>
              <th className="p-2">Date</th>
              <th className="p-2">RSVPs</th>
              <th className="p-2">Revenue</th>
            </tr>
          </thead>
          <tbody>
            {myEvents.map((event) => (
              <tr key={event.id} className="border-t">
                <td className="p-2">{event.title}</td>
                <td className="p-2">
                  {new Date(event.date).toLocaleDateString()}{" "}
                  {new Date(event.date).toLocaleTimeString()}
                </td>
                <td className="p-2">{event.rsvp_count || 0}</td>
                <td className="p-2">
                  ₹{(event.rsvp_count || 0) * event.price}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default AdminDashboard;
