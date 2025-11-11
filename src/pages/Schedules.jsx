import { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import AddScheduleForm from "../components/AddScheduleForm";

export default function Schedules() {
  const { isAdmin } = useAuth();
  const [schedules, setSchedules] = useState([]);

  // 🧠 Load schedules from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem("examSchedules");
    if (saved) setSchedules(JSON.parse(saved));
  }, []);

  // 🧠 Whenever schedules change, save them
  useEffect(() => {
    localStorage.setItem("examSchedules", JSON.stringify(schedules));
  }, [schedules]);

  // 🕒 Convert time to AM/PM
  const formatTime = (timeStr) => {
    if (!timeStr) return "";
    const [hour, minute] = timeStr.split(":").map(Number);
    const date = new Date();
    date.setHours(hour);
    date.setMinutes(minute);
    return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  };

  // ➕ Add exam (admin only)
  const handleAddSchedule = (newSchedule) => {
    // Check for time overlap (same day)
    const overlap = schedules.some((exam) => {
      if (exam.day !== newSchedule.day) return false;

      const [sH, sM] = exam.startTime.split(":").map(Number);
      const [eH, eM] = exam.endTime.split(":").map(Number);
      const [nSH, nSM] = newSchedule.startTime.split(":").map(Number);
      const [nEH, nEM] = newSchedule.endTime.split(":").map(Number);

      const startMins = sH * 60 + sM;
      const endMins = eH * 60 + eM;
      const newStart = nSH * 60 + nSM;
      const newEnd = nEH * 60 + nEM;

      return (
        (newStart >= startMins && newStart < endMins) ||
        (newEnd > startMins && newEnd <= endMins)
      );
    });

    if (overlap) {
      alert("⚠ Exam time overlaps with an existing exam on this day.");
      return;
    }

    const updated = [...schedules, newSchedule];
    setSchedules(updated);
  };

  // 🗑 Delete exam (admin only)
  const handleDelete = (index) => {
    const updated = schedules.filter((_, i) => i !== index);
    setSchedules(updated);
  };

  return (
    <div className="max-w-6xl mx-auto mt-8 bg-white shadow-lg rounded-xl p-8 border border-gray-200">
      <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">
        🧾 Exam Schedules
      </h2>

      {/* Admin add exam */}
      {isAdmin ? (
        <AddScheduleForm onAdd={handleAddSchedule} />
      ) : (
        <p className="bg-yellow-100 border border-yellow-400 text-yellow-700 px-4 py-3 rounded mb-6">
          <strong>Note:</strong> Only admin can add new exam schedules.
        </p>
      )}

      {/* Schedule Table */}
      <div className="overflow-x-auto">
        <table className="min-w-full border border-gray-200 rounded-lg overflow-hidden">
          <thead className="bg-blue-600 text-white">
            <tr>
              <th className="py-3 px-4 text-left">Subject</th>
              <th className="py-3 px-4 text-left">Day</th>
              <th className="py-3 px-4 text-left">Start Time</th>
              <th className="py-3 px-4 text-left">End Time</th>
              {isAdmin && <th className="py-3 px-4 text-center">Action</th>}
            </tr>
          </thead>
          <tbody>
            {schedules.length > 0 ? (
              schedules.map((exam, index) => (
                <tr
                  key={index}
                  className="border-b hover:bg-blue-50 transition duration-200"
                >
                  <td className="py-3 px-4 font-medium">{exam.subject}</td>
                  <td className="py-3 px-4">{exam.day}</td>
                  <td className="py-3 px-4">{formatTime(exam.startTime)}</td>
                  <td className="py-3 px-4">{formatTime(exam.endTime)}</td>
                  {isAdmin && (
                    <td className="py-3 px-4 text-center">
                      <button
                        onClick={() => handleDelete(index)}
                        className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg transition"
                      >
                        Delete
                      </button>
                    </td>
                  )}
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan={isAdmin ? 5 : 4}
                  className="text-center text-gray-500 py-6"
                >
                  No exams scheduled yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}