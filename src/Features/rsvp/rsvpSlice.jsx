import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

const API_URL = "http://localhost:5000/api/rsvp";

// 1. Submit RSVP
export const submitRSVP = createAsyncThunk(
  "rsvp/submitRSVP",
  async (payload, { rejectWithValue }) => {
    try {
      const token = localStorage.getItem("token"); // ✅ get saved JWT
      const res = await axios.post("http://localhost:5000/api/rsvp", payload, {
        headers: { Authorization: `Bearer ${token}` }, // ✅ attach token
      });
      return res.data;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || "Failed to RSVP");
    }
  }
);


// 2. Fetch RSVPs for an event (host view)
export const fetchEventRSVPs = createAsyncThunk(
  "rsvp/fetchEventRSVPs",
  async (eventId) => {
    const res = await axios.get(`${API_URL}/event/${eventId}`);
    return res.data; // [{ name, email, ticketId, checkedIn }]
  }
);

export const fetchRSVPs = createAsyncThunk(
  "rsvp/fetchRSVPs",
  async (_, {rejectWithValue}) => {
    try {
      const token = localStorage.getItem("token");
      const res = await axios.get(`${API_URL}/me`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      return res.data.data || res.data;
      
    } catch (error) {
      return rejectWithValue(err.response?.data?.message || "Failed to fetch my rsvp");
      
    }
  }
);

// 3. Validate QR Code
export const validateQR = createAsyncThunk(
  "rsvp/validateQR",
  async (qrCode) => {
    const res = await axios.post(`${API_URL}/validate`, { qrCode });
    return res.data; // { valid: true/false, guestInfo }
  }
);

const rsvpSlice = createSlice({
  name: "rsvp",
  initialState: {
    rsvps: [],
    ticket: null,
    status: "idle",
    error: null,
    validation: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      // Submit RSVP
      .addCase(submitRSVP.pending, (state) => {
        state.status = "loading";
      })
      .addCase(submitRSVP.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.ticket = action.payload;
      })
      .addCase(submitRSVP.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload || action.error.message;
      })

      .addCase(fetchRSVPs.pending, (state) => {
        state.status = "loading";
      })

      .addCase(fetchRSVPs.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.rsvps = action.payload;
      })

      .addCase(fetchRSVPs.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload || action.error.message;
      })

      // Fetch RSVPs

      .addCase(fetchEventRSVPs.pending, (state) => {
        state.status = "loading";
      })

      .addCase(fetchEventRSVPs.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.rsvps = action.payload;
      })

      .addCase(fetchEventRSVPs.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload || action.error.message;
      })

      // Validate QR
      .addCase(validateQR.pending, (state) => {
        state.status = "loading";
      })

      .addCase(validateQR.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.validation = action.payload; 
      })

      .addCase(validateQR.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload || action.error.message;
      });
  },
});

export default rsvpSlice.reducer;
