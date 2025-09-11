import { useFormik } from "formik";
import * as yup from "yup";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import { submitRSVP } from "../Features/rsvp/rsvpSlice";

function RSVP() {
  const dispatch = useDispatch();
  const { eventId } = useParams();
  const { user } = useSelector((state) => state.auth); // from auth slice
  const { ticket, status, error } = useSelector((state) => state.rsvp);

  const formik = useFormik({
    enableReinitialize: true,
    initialValues: {
      name: user?.name || "",
      email: user?.email || "",
      phoneno: "",
      attending: 1,
      isAttending: "",
    },
    validationSchema: yup.object({
      name: yup.string().required("Name is required"),
      email: yup.string().email("Enter a valid email").required("Email is required"),
      phoneno: yup.string().required("Phone number is required"),
      attending: yup.number().min(1, "At least 1 guest").required(),
      isAttending: yup.string().required("Please select an option"),
    }),
    onSubmit: (values) => {
      const payload = { ...values, eventId, userId: user.id };
      dispatch(submitRSVP(payload));
    },
  });

  return (
    <div className="max-w-3xl m-auto bg-gray-200 py-6 px-4 rounded-lg shadow-lg">
      <h1 className="text-2xl font-bold mb-2">RSVP for {eventId}</h1>
      <p className="mb-4">Confirm your attendance below. Once submitted, you’ll receive a QR code ticket.</p>

      <form onSubmit={formik.handleSubmit}>
        {/* Name */}
        <div className="mb-4">
          <label htmlFor="name" className="block mb-1 font-medium">Full Name</label>
          <input
            type="text"
            name="name"
            value={formik.values.name}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            className="w-full border rounded p-2"
            disabled // cannot edit, comes from auth
          />
        </div>

        {/* Email */}
        <div className="mb-4">
          <label htmlFor="email" className="block mb-1 font-medium">Email</label>
          <input
            type="email"
            name="email"
            value={formik.values.email}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            className="w-full border rounded p-2"
            disabled
          />
        </div>

        {/* Phone */}
        <div className="mb-4">
          <label htmlFor="phoneno" className="block mb-1 font-medium">Phone No</label>
          <input
            type="text"
            name="phoneno"
            value={formik.values.phoneno}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            className="w-full border rounded p-2"
          />
          {formik.touched.phoneno && formik.errors.phoneno && (
            <p className="text-red-500 text-sm">{formik.errors.phoneno}</p>
          )}
        </div>

        {/* Number of Guests */}
        <div className="mb-4">
          <label htmlFor="attending" className="block mb-1 font-medium">Number of Guests</label>
          <input
            type="number"
            name="attending"
            value={formik.values.attending}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            className="w-full border rounded p-2"
          />
        </div>

        {/* Attendance Option */}
        <div className="mb-4">
          <label htmlFor="isAttending" className="block mb-1 font-medium">Will you attend?</label>
          <select
            name="isAttending"
            value={formik.values.isAttending}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            className="w-full border rounded p-2"
          >
            <option value="">-- Select --</option>
            <option value="Yes">Yes</option>
            <option value="Maybe">Maybe</option>
            <option value="No">No</option>
          </select>
        </div>

        {/* Submit */}
        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
        >
          Submit RSVP
        </button>
      </form>

      {/* Feedback */}
      {status === "loading" && <p className="mt-4 text-blue-500">Submitting RSVP...</p>}
      {error && <p className="mt-4 text-red-500">Error: {error}</p>}
      {ticket && (
        <div className="mt-6 bg-green-100 p-4 rounded text-center">
          <p>✅ RSVP Successful! Ticket ID: {ticket.ticketId}</p>
          <img src={ticket.qrCode} alt="QR Code" className="mt-3 w-32 h-32 mx-auto border" />
        </div>
      )}
    </div>
  );
}

export default RSVP;
