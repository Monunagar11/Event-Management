import Herobg from "../assets/images/contact-content-bg.jpg"
import ourMisson from "../assets/images/blog/blog-details/blog-more-2.jpg"


function About() {
    return (
        <>
       <div className="m-5">
  <div className="relative bg-gradient-to-r from-purple-600 to-blue-600 min-h-auto text-white overflow-hidden">
    {/* Background Image */}
    <div className="absolute inset-0">
      <img
        src={Herobg}
        alt="Background Image"
        className="object-cover object-center w-full "
      />
      <div className="absolute inset-0 bg-black opacity-50"></div>
    </div>

    {/* Content */}
    <div className="grid place-content-center text-center relative z-10 p-6">
      <h1 className="text-2xl font-bold text-blue-400 sm:text-4xl relative inline-block before:content-[''] before:absolute before:left-0 before:-bottom-1 before:h-1 before:w-full before:bg-blue-300">
        About Page
      </h1>
    <div className="flex justify-center items-center">
      <p className="text-white mt-4 max-w-2xl mx-auto">
        We are on a mission to make event management simple, accessible, and
        enjoyable for everyone — whether you're hosting a grand conference or a
        cozy get-together.
      </p>
      </div>
    </div>
  </div>

       {/* our mission */}
       <div className="bg-white py-12 px-6">
  <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-8 items-center">
    
    {/* Text Section */}
    <div>
      <h2 className="text-3xl font-bold text-gray-800 mb-4 relative inline-block before:content-[''] before:absolute before:-bottom-1 before:left-0 before:w-16 before:h-1 before:bg-blue-500">
        Our Mission
      </h2>
      <p className="text-gray-600 sm:text-2xl leading-relaxed">
        At <span className="font-semibold">[Your App Name]</span>, we believe that every event — big or small — deserves to be unforgettable. 
        Our platform empowers hosts to create, manage, and promote their events effortlessly, while giving guests 
        a seamless RSVP experience complete with digital tickets and QR code check-in.
      </p>
    </div>

    {/* Image Section */}
    <div>
      <img
        src={ourMisson}
        alt="Event Management"
        className="w-full h-auto rounded-lg shadow-lg object-cover"
      />
    </div>

  </div>
</div>

        {/* how it works */}
        <div className="bg-gray-50 py-12 px-6">
  <div className="max-w-7xl mx-auto text-center mb-10">
    <h2 className="text-3xl font-bold text-gray-800 relative inline-block before:content-[''] before:absolute before:-bottom-1 before:left-1/2 before:-translate-x-1/2 before:w-20 before:h-1 before:bg-blue-500">
      How It Works
    </h2>
    <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
      We’ve made event management simple. Follow these steps and you’re ready to host your next big event.
    </p>
  </div>

  <div className="max-w-7xl mx-auto grid gap-8 md:grid-cols-4">
    {/* Step 1 */}
    <div className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition">
      <div className="text-blue-600 font-bold text-lg mb-2">1.</div>
      <h3 className="font-semibold text-gray-800">Create Your Event</h3>
      <p className="text-gray-600 text-sm mt-2">
        Add all the details — title, date, location, capacity, and more.
      </p>
    </div>

    {/* Step 2 */}
    <div className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition">
      <div className="text-blue-600 font-bold text-lg mb-2">2.</div>
      <h3 className="font-semibold text-gray-800">Invite & Share</h3>
      <p className="text-gray-600 text-sm mt-2">
        Send invites directly or make your event public to attract attendees.
      </p>
    </div>

    {/* Step 3 */}
    <div className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition">
      <div className="text-blue-600 font-bold text-lg mb-2">3.</div>
      <h3 className="font-semibold text-gray-800">Guests RSVP Online</h3>
      <p className="text-gray-600 text-sm mt-2">
        Attendees register in seconds and get their unique QR code ticket.
      </p>
    </div>

    {/* Step 4 */}
    <div className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition">
      <div className="text-blue-600 font-bold text-lg mb-2">4.</div>
      <h3 className="font-semibold text-gray-800">Check-in with Ease</h3>
      <p className="text-gray-600 text-sm mt-2">
        Scan QR codes on the day of the event for smooth entry management.
      </p>
    </div>
  </div>
</div>


        {/* why choose us */}
        <div className="bg-white py-12 px-6">
  <div className="max-w-7xl mx-auto text-center mb-10">
    <h2 className="text-3xl font-bold text-gray-800 relative inline-block before:content-[''] before:absolute before:-bottom-1 before:left-1/2 before:-translate-x-1/2 before:w-20 before:h-1 before:bg-blue-500">
      Why Choose Us
    </h2>
    <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
      Our platform is designed with you in mind — whether you're organizing or attending, 
      we make events effortless.
    </p>
  </div>

  <div className="max-w-7xl mx-auto grid gap-6 md:grid-cols-2 lg:grid-cols-4">
    {/* Card 1 */}
    <div className="bg-gray-50 p-6 rounded-lg shadow hover:shadow-lg transition text-center">
      <div className="text-green-500 text-3xl mb-3">✔</div>
      <h3 className="font-semibold text-gray-800">Easy to Use</h3>
      <p className="text-gray-600 text-sm mt-2">
        Clean, intuitive interface for both hosts and guests.
      </p>
    </div>

    {/* Card 2 */}
    <div className="bg-gray-50 p-6 rounded-lg shadow hover:shadow-lg transition text-center">
      <div className="text-green-500 text-3xl mb-3">✔</div>
      <h3 className="font-semibold text-gray-800">Secure</h3>
      <p className="text-gray-600 text-sm mt-2">
        Your data and transactions are protected with the latest security standards.
      </p>
    </div>

    {/* Card 3 */}
    <div className="bg-gray-50 p-6 rounded-lg shadow hover:shadow-lg transition text-center">
      <div className="text-green-500 text-3xl mb-3">✔</div>
      <h3 className="font-semibold text-gray-800">All-in-One</h3>
      <p className="text-gray-600 text-sm mt-2">
        From event creation to check-in — we’ve got you covered.
      </p>
    </div>

    {/* Card 4 */}
    <div className="bg-gray-50 p-6 rounded-lg shadow hover:shadow-lg transition text-center">
      <div className="text-green-500 text-3xl mb-3">✔</div>
      <h3 className="font-semibold text-gray-800">Fast RSVP</h3>
      <p className="text-gray-600 text-sm mt-2">
        Register in seconds and get instant confirmation.
      </p>
    </div>
  </div>
</div>


        {/* call to actiop button */}
       <div className="bg-gradient-to-r from-blue-600 to-purple-600 py-16 px-6 text-center text-white">
  <div className="max-w-3xl mx-auto">
    <h2 className="text-3xl font-bold mb-4">
      Be Part of the Experience
    </h2>
    <p className="text-lg mb-6">
      Whether you’re planning your first event or you’re a seasoned organizer, 
      <span className="font-semibold"> [Your App Name] </span>
      gives you the tools to bring people together effortlessly.
    </p>
    <a
      href="/createevent"
      className="bg-white text-blue-600 font-semibold py-3 px-6 rounded-lg shadow hover:bg-gray-100 transition"
    >
      Create Your Event Today
    </a>
  </div>
</div>

</div>
       </>
    );
}

export default About;