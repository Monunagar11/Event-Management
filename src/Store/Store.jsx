import { configureStore } from "@reduxjs/toolkit";
import eventsReducer from "../Features/event/eventSlice";
import authReducer from "../Features/auth/authSlice";
import rsvpReducer from "../Features/rsvp/rsvpSlice";

const Store = configureStore({
  reducer: {
    events: eventsReducer,
    auth: authReducer,
    rsvp: rsvpReducer,
  },
});

export default Store;
