import { useDispatch, useSelector } from "react-redux";
import { useFormik } from "formik";
import * as yup from "yup";
import { createEvent, fetchMyEvents, updateEvent } from "../Features/event/eventSlice";
import { useNavigate, useParams } from "react-router-dom";
import { useEffect } from "react";

function UpdateEvent() {
    const { id } = useParams(); // ✅ Get event id from URL
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { myEvents, loading } = useSelector((state) => state.events);

  // ✅ Load user’s events if not already fetched
  useEffect(() => {
    if (!myEvents || myEvents.length === 0) {
      dispatch(fetchMyEvents());
    }
  }, [dispatch, myEvents]);

  // ✅ Find the event to update
  const existingEvent = myEvents.find((e) => e.id === Number(id));

  const formik = useFormik({
    enableReinitialize: true, // important for prefilling form
    initialValues: {
      title: existingEvent?.title || "",
      description: existingEvent?.description || "",
      location: existingEvent?.location || "",
      date_time: existingEvent?.date_time
        ? new Date(existingEvent.date_time).toISOString().slice(0, 16) // ✅ format for datetime-local
        : "",
      capacity: existingEvent?.capacity || 0,
      price: existingEvent?.price || 0,
    },
    validationSchema: yup.object({
      title: yup.string().required("Title is required"),
      description: yup.string().required("Description is required"),
      location: yup.string().required("Location is required"),
      date_time: yup.date().required("Date & time is required"),
      capacity: yup.number().min(1, "Capacity must be at least 1"),
      price: yup.number().min(0, "Price must be >= 0"),
    }),
    onSubmit: async (values) => {
      await dispatch(updateEvent({ id, eventData: values }));
      navigate("/myevent");
    },
  });

  if (loading) return <p className="text-center mt-10">Loading event...</p>;
  if (!existingEvent) return <p className="text-center mt-10">Event not found</p>;
            return (
        
            <div className="max-w-7xl min-w-[350px] mx-auto bg-gray-100 py-10 px-4">
  {/* Form Card */}
  <div className="max-w-2xl mx-auto bg-white shadow-lg rounded-xl ring-1 ring-gray-200 p-8">
    {/* Header */}
    <h1 className="text-2xl font-bold text-gray-800 mb-2 text-center">
      Update Event
    </h1>
    <p className="text-gray-600 text-center mb-8">
      Fill in the details below to update your event. 
    </p>

    {/* Form */}
    <form onSubmit={formik.handleSubmit} className="space-y-5">
      {/* Title */}
      <div>
        <label htmlFor="title" className="block mb-2 text-sm font-medium text-gray-700">
          Title <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          name="title"
          placeholder="Enter event title"
          value={formik.values.title}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg 
                     focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5"
        />
        {formik.errors.title && formik.touched.title && (
          <p className="text-red-500 text-xs mt-1">{formik.errors.title}</p>
        )}
      </div>

      {/* Description */}
      <div>
        <label htmlFor="description" className="block mb-2 text-sm font-medium text-gray-700">
          Description <span className="text-red-500">*</span>
        </label>
        <textarea
          name="description"
          placeholder="Write a brief description about your event..."
          rows="3"
          value={formik.values.description}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg 
                     focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 resize-none"
        />
        {formik.errors.description && formik.touched.description && (
          <p className="text-red-500 text-xs mt-1">{formik.errors.description}</p>
        )}
      </div>

      {/* Location */}
      <div>
        <label htmlFor="location" className="block mb-2 text-sm font-medium text-gray-700">
          Location <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          name="location"
          placeholder="Venue or meeting link"
          value={formik.values.location}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg 
                     focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5"
        />
        {formik.errors.location && formik.touched.location && (
          <p className="text-red-500 text-xs mt-1">{formik.errors.location}</p>
        )}
      </div>

      {/* Date & Time */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="date_time" className="block mb-2 text-sm font-medium text-gray-700">
            Date <span className="text-red-500">*</span>
          </label>
          <input
            type="datetime-local"
            name="date_time"
            value={formik.values.date_time}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg 
                       focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5"
          />
          {formik.errors.date_time && formik.touched.date_time && (
            <p className="text-red-500 text-xs mt-1">{formik.errors.date_time}</p>
          )}
        </div>

        {/* <div>
          <label htmlFor="time" className="block mb-2 text-sm font-medium text-gray-700">
            Time <span className="text-red-500">*</span>
          </label>
          <input
            type="time"
            name="time"
            value={formik.values.time}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg 
                       focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5"
          />
          {formik.errors.time && formik.touched.time && (
            <p className="text-red-500 text-xs mt-1">{formik.errors.time}</p>
          )}
        </div> */}
      </div>

      {/* Capacity & Price */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="capacity" className="block mb-2 text-sm font-medium text-gray-700">
            Capacity
          </label>
          <input
            type="number"
            name="capacity"
            placeholder="Number of attendees"
            value={formik.values.capacity}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg 
                       focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5"
          />
        </div>

        <div>
          <label htmlFor="price" className="block mb-2 text-sm font-medium text-gray-700">
            Price (₹)
          </label>
          <input
            type="number"
            name="price"
            placeholder="Enter ticket price"
            value={formik.values.price}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg 
                       focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5"
          />
        </div>
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        className="w-full text-white bg-blue-600 hover:bg-blue-700 
                   focus:ring-4 focus:outline-none focus:ring-blue-300 
                   font-medium rounded-lg text-sm px-5 py-2.5 text-center"
      >
        Update Event
      </button>
    </form>
  </div>
</div>

            );
    }

export default UpdateEvent;