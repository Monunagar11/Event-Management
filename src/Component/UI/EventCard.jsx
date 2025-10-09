import event1 from "../../assets/images/speakers/speaker-1.jpg"

function EventCard() {
    return (
        
        <div className="inset-0">
            <div className="relative overflow-hidden group ">
            <img src={event1} alt="Background Image" className="object-cover object-center w-full h-full opacity-50  group-hover:opacity-100 transition-all duration-300" />
            <div className="absolute p-2 bg-white bottom-1 -left-40 overflow-hidden transition-all group-hover:left-20 transition-all duration-500">
                <h1>James</h1>
            </div>

            </div>
        </div>
        
    );
}

export default EventCard;