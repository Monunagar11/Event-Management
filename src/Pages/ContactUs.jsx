import { NavLink } from "react-router";

function ContactUs() {
    return (
        <>
    <div className="w-full">
      {/* HERO / INTRO */}
      <section className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-16 px-6 text-center">
        <h1 className="text-4xl font-bold mb-4">Contact Us</h1>
        <p className="text-lg max-w-2xl mx-auto">
          Have questions, feedback, or need assistance? We’re here to help you make your event a success.
        </p>
      </section>

      {/* CONTACT INFO */}
      <section className="py-16 px-6 max-w-4xl mx-auto">
        <h2 className="text-3xl font-semibold text-gray-800 mb-6 text-center">
          Our Contact Details
        </h2>
        <ul className="space-y-4 text-lg text-gray-700">
          <li>📧 <strong>Email:</strong> support@youreventapp.com</li>
          <li>📞 <strong>Phone:</strong> +91-98765-43210</li>
          <li>📍 <strong>Address:</strong> 2nd Floor, ABC Business Center, Bengaluru, India</li>
          <li>⏰ <strong>Working Hours:</strong> Mon–Sat, 9:00 AM – 6:00 PM</li>
        </ul>
      </section>

      {/* CTA */}
      <section className="bg-gray-100 py-16 px-6 text-center">
        <p className="text-lg text-gray-700 mb-6">
          We’ll get back to you within 24 hours. Let’s make your event unforgettable!
        </p>
        <NavLink
          to="/createevent"
          className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold shadow hover:bg-blue-700 transition"
        >
          Create Your Event Now
        </NavLink>
      </section>
    </div>
        </>
    );
}

export default ContactUs;