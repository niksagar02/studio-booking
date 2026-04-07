"use client";

import { useState } from "react";

type Booking = {
  clientName: string;
  date: string;
  startTime: string;
  endTime: string;
  bookedBy?: string;
};

export default function Home() {
  const [clientName, setClientName] = useState("");
  const [date, setDate] = useState("");
  const [startTime, setStartTime] = useState("");
  const [endTime, setEndTime] = useState("");
  const [bookedBy, setBookedBy] = useState("");
  const [bookings, setBookings] = useState<Booking[]>([]);

  const handleAddBooking = (e: React.FormEvent) => {
    e.preventDefault();

    if (!clientName || !date || !startTime || !endTime) {
      alert("Please fill all required fields");
      return;
    }

    if (startTime >= endTime) {
      alert("End time must be later than start time");
      return;
    }

    const isConflict = bookings.some(
      (booking) =>
        booking.date === date &&
        startTime < booking.endTime &&
        endTime > booking.startTime
    );

    if (isConflict) {
      alert("This slot is already booked");
      return;
    }

    const newBooking: Booking = {
      clientName,
      date,
      startTime,
      endTime,
      bookedBy,
    };

    setBookings([...bookings, newBooking]);

    setClientName("");
    setDate("");
    setStartTime("");
    setEndTime("");
    setBookedBy("");
  };

  return (
    <main className="min-h-screen bg-purple-50 px-4 py-8">
      <div className="mx-auto max-w-2xl rounded-2xl bg-white p-6 shadow-lg">
        
        {/* Heading */}
        <h1 className="text-center text-3xl font-bold text-gray-900">
          Dance Nirvana Studio Booking
        </h1>
        <p className="mt-2 text-center text-sm text-gray-500">
          Manage studio rental bookings easily
        </p>

        {/* Form */}
        <form onSubmit={handleAddBooking} className="mt-8 space-y-4">

          {/* Client Name */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Client Name
            </label>
            <input
              type="text"
              placeholder="Enter client name"
              value={clientName}
              onChange={(e) => setClientName(e.target.value)}
              className="w-full rounded-lg border border-gray-300 p-3 focus:border-purple-500 outline-none"
            />
          </div>

          {/* Date */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Date
            </label>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full rounded-lg border border-gray-300 p-3 focus:border-purple-500 outline-none"
            />
          </div>

          {/* Time */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Start Time
              </label>
              <input
                type="time"
                value={startTime}
                onChange={(e) => setStartTime(e.target.value)}
                className="w-full rounded-lg border border-gray-300 p-3 focus:border-purple-500 outline-none"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                End Time
              </label>
              <input
                type="time"
                value={endTime}
                onChange={(e) => setEndTime(e.target.value)}
                className="w-full rounded-lg border border-gray-300 p-3 focus:border-purple-500 outline-none"
              />
            </div>
          </div>

          {/* Booked By (Optional) */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Booked By (Optional)
            </label>
            <select
              value={bookedBy}
              onChange={(e) => setBookedBy(e.target.value)}
              className="w-full rounded-lg border border-gray-300 p-3 focus:border-purple-500 outline-none"
            >
              <option value="">Leave blank</option>
              <option value="Deepika">Deepika</option>
              <option value="Avinash">Avinash</option>
            </select>
          </div>

          {/* Button */}
          <button
            type="submit"
            className="w-full rounded-lg bg-purple-600 p-3 text-white font-medium hover:bg-purple-700 transition"
          >
            Add Booking
          </button>
        </form>

        {/* Booking List */}
        <div className="mt-10">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">
            Current Bookings
          </h2>

          {bookings.length === 0 ? (
            <div className="text-center text-gray-500 border border-dashed p-4 rounded-lg bg-gray-50">
              No bookings added yet
            </div>
          ) : (
            <div className="space-y-3">
              {bookings.map((booking, index) => (
                <div
                  key={index}
                  className="border rounded-xl p-4 bg-gray-50 shadow-sm"
                >
                  <p><strong>Client:</strong> {booking.clientName}</p>
                  <p><strong>Date:</strong> {booking.date}</p>
                  <p>
                    <strong>Time:</strong> {booking.startTime} - {booking.endTime}
                  </p>
                  {booking.bookedBy && (
                    <p><strong>Booked By:</strong> {booking.bookedBy}</p>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

      </div>
    </main>
  );
}