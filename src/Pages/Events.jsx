import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchEvents } from "../Features/event/eventSlice";
import { Link } from "react-router-dom";

import HeroRight from "../assets/images/hero-right.png";

import { FaLocationDot } from "react-icons/fa6";
import { SlCalender } from "react-icons/sl";
import { GrCurrency } from "react-icons/gr";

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

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3  gap-6 mt-6 text-black">
        {loading && <p className="text-gray-500">Loading events...</p>}
        {error && <p className="text-red-500">{error}</p>}

        {!loading &&
          events.length > 0 &&
          events.map((event) => (
            <div
              key={event.id}
              className="bg-gray-100 w-[300px] shadow-lg rounded-lg p-4 flex flex-col"
            >
              <div className="p-2 bg-cover w-full rounded-lg h-50 relative overflow-hidden" 
              style={{ backgroundImage: `url(${HeroRight})` }}>
                <div>
                  {event.date ? (
                    <div className="m-2 p-2 bg-white w-fit flex flex-col items-center gap-0 leading-3 rounded-lg">
                      <span className="font-bold">
                        {new Date(event.date).getUTCDate()}
                      </span>
                      <span className="text-sm">
                        {new Date(event.date).toLocaleString("default", {
                          month: "short",
                        })}
                      </span>
                    </div>
                  ) : (
                    "N/A"
                  )}
                </div>
              </div>
              <h2 className="my-1 text-lg font-bold text-gray-800">
                {event.title}
              </h2>
              <p className="text-sm "> <SlCalender className="inline"/> 
                {event.date
                  ? new Date(event.date).toLocaleDateString("default", {
                      weekday: "long",
                      year: "numeric",
                      month: "long",
                      day: "2-digit",
                      hour: "2-digit",
                      minute: "2-digit",
                      second: "2-digit",
                      hour12: false, // Use 24-hour format
                    })
                  : "N/A"}
              </p>
              <p><FaLocationDot className="inline"/> {event.location}</p>
              <p className="mt-2 text-sm line-clamp-3"><GrCurrency className="inline"/> From ₹{event.price}</p>
              <Link
                to={`/rsvp/${event.id}`}
                className="mt-3 px-3 py-1 bg-blue-500 text-white text-sm rounded hover:bg-blue-600 self-start"
              >
                Book Event
              </Link>
            </div>
          ))}
      </div>
    </div>
  );
}

export default Events;
