// import EventGrid from "../Component/Layout/EventGrid";
// import EventCard from "../Component/UI/EventCard";
// import HeroSection from "../Component/UI/HeroSection";

import HeroRight from "../assets/images/hero-right.png";
import BgAudience from "../assets/images/contact-content-bg.jpg";
import Schedule1 from "../assets/images/schedule/schedule-1.jpg";
import Schedule2 from "../assets/images/schedule/schedule-2.jpg";
import Schedule3 from "../assets/images/schedule/schedule-3.jpg";
import Schedule4 from "../assets/images/schedule/schedule-4.jpg";
import { NavLink } from "react-router";

function Home() {
  return (
    <div className="w-full">
      {/* HERO SECTION */}
      <section className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-4 px-6">
        <div className="max-w-7xl mx-auto flex lg:flex-row items-center gap-2">
          {/* Text Content */}
          <div className="lg:w-1/2 text-center lg:text-left">
            <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-4">
              Manage & Attend Events Seamlessly
            </h1>
            <p className="text-lg mb-6">
              Discover upcoming events, RSVP in seconds, and get your ticket
              with a QR code for easy check-in.
            </p>
            <NavLink
              to="/createevent"
              className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold shadow hover:bg-gray-100 transition"
            >
              View Events
            </NavLink>
          </div>

          {/* Image */}
          <div className="hidden md:block lg:w-1/2 flex justify-center">
            <img src={HeroRight} alt="Event Hero" className="w-full max-w-md" />
          </div>
        </div>
      </section>

      {/* ABOUT / INTRO SECTION */}
      <section
        className="relative bg-cover bg-center py-20 px-6 text-white"
        style={{ backgroundImage: `url(${BgAudience})` }}
      >
        <div className="absolute inset-0 bg-black bg-opacity-60"></div>
        <div className="relative max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">
            Your Gateway to Unforgettable Events
          </h2>
          <p className="text-lg max-w-2xl mx-auto">
            Whether you're hosting or attending, our platform gives you all the
            tools to create, share, and enjoy events effortlessly.
          </p>
        </div>
      </section>

      {/* EVENT HIGHLIGHTS */}
      <section className="py-16 px-6 max-w-7xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-12">
          Event Highlights
        </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            { img: Schedule1, title: "Tech Conference 2025" },
            { img: Schedule2, title: "Startup Pitch Night" },
            { img: Schedule3, title: "Music Fest 2025" },
            { img: Schedule4, title: "AI Workshop" },
          ].map((item, idx) => (
            <div
              key={idx}
              className="bg-white rounded-lg shadow hover:shadow-lg overflow-hidden transition"
            >
              <img
                src={item.img}
                alt={item.title}
                className="w-full h-40 object-cover"
              />
              <div className="p-4">
                <h3 className="text-lg font-semibold">{item.title}</h3>
                <p className="text-sm text-gray-500">
                  Join and make unforgettable memories.
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="bg-gradient-to-r from-purple-600 to-blue-600 py-16 px-6 text-center text-white">
        <h2 className="text-3xl font-bold mb-4">Ready to Host Your Event?</h2>
        <p className="text-lg mb-6">
          Create your event today and invite attendees with ease.
        </p>
        <NavLink
          to="/createevent"
          className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold shadow hover:bg-gray-100 transition"
        >
          Get Started
        </NavLink>
      </section>
    </div>
  );
}

export default Home;
