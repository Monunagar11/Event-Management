import EventCard from "../UI/EventCard";


function EventGrid() {
    return (
        <div className="m-auto grid place-items-center gap-10 grid-cols-2 sm:grid-cols-3 md:grid-cols-4">
            <EventCard />
            <EventCard />
            <EventCard />
            <EventCard />
            <EventCard />
            <EventCard />
            <EventCard />
            <EventCard />
        </div>
    );
}

export default EventGrid;