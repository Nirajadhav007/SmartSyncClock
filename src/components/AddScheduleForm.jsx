import { useState } from "react";

export default function AddScheduleForm({ onAdd }) {
  const [subject, setSubject] = useState("");
  const [day, setDay] = useState("");
  const [startHour, setStartHour] = useState("");
  const [startMinute, setStartMinute] = useState("");
  const [startMeridian, setStartMeridian] = useState("AM");
  const [endHour, setEndHour] = useState("");
  const [endMinute, setEndMinute] = useState("");
  const [endMeridian, setEndMeridian] = useState("AM");
  const [loading, setLoading] = useState(false);

  const to24HourFormat = (hour, minute, meridian) => {
    let h = parseInt(hour, 10);
    const m = (minute ?? "00").toString().padStart(2, "0");
    if (meridian === "PM" && h < 12) h += 12;
    if (meridian === "AM" && h === 12) h = 0;
    return `${h.toString().padStart(2, "0")}:${m}`;
  };

  const resetForm = () => {
    setSubject(""); setDay("");
    setStartHour(""); setStartMinute(""); setStartMeridian("AM");
    setEndHour(""); setEndMinute(""); setEndMeridian("AM");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!subject || !day || !startHour || !endHour) {
      alert("Please fill all required fields"); return;
    }

    const startTime = to24HourFormat(startHour, startMinute, startMeridian);
    const endTime   = to24HourFormat(endHour,   endMinute,   endMeridian);

    setLoading(true);
    try {
      const url = `http://${window.location.hostname}/api/add?subject=${encodeURIComponent(subject)}&day=${encodeURIComponent(day)}&startTime=${encodeURIComponent(startTime)}&endTime=${encodeURIComponent(endTime)}`;
      const res = await fetch(url);
      const data = await res.json();

      if (data.status === "added") {
        if (onAdd) onAdd({ subject, day, startTime, endTime });
        // notify listeners (ScheduleTable) to refresh
        window.dispatchEvent(new CustomEvent("exam-added"));
        resetForm();
      } else {
        alert(data.error || "Unknown response from device");
      }
    } catch (err) {
      console.error(err);
      alert("Failed to reach ESP32");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}
      className="bg-blue-50 shadow-md rounded-lg p-6 border border-blue-200 mb-8">
      <h3 className="text-2xl font-semibold mb-4 text-blue-800">➕ Add New Exam</h3>

      <div className="grid md:grid-cols-2 gap-4">
        <input
          type="text" placeholder="Subject" value={subject}
          onChange={(e) => setSubject(e.target.value)}
          className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-400"
        />

        <select
          value={day} onChange={(e) => setDay(e.target.value)}
          className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-400">
          <option value="">Select Day</option>
          <option>Monday</option><option>Tuesday</option><option>Wednesday</option>
          <option>Thursday</option><option>Friday</option><option>Saturday</option>
        </select>

        {/* Start Time */}
        <div className="flex items-center gap-2">
          <input type="number" placeholder="Hr" min="1" max="12" value={startHour}
            onChange={(e) => setStartHour(e.target.value)}
            className="w-20 border border-gray-300 rounded-lg px-2 py-2 focus:ring-2 focus:ring-blue-400" />
          <input type="number" placeholder="Min" min="0" max="59" value={startMinute}
            onChange={(e) => setStartMinute(e.target.value)}
            className="w-20 border border-gray-300 rounded-lg px-2 py-2 focus:ring-2 focus:ring-blue-400" />
          <select value={startMeridian} onChange={(e) => setStartMeridian(e.target.value)}
            className="border border-gray-300 rounded-lg px-2 py-2 focus:ring-2 focus:ring-blue-400">
            <option>AM</option><option>PM</option>
          </select>
        </div>

        {/* End Time */}
        <div className="flex items-center gap-2">
          <input type="number" placeholder="Hr" min="1" max="12" value={endHour}
            onChange={(e) => setEndHour(e.target.value)}
            className="w-20 border border-gray-300 rounded-lg px-2 py-2 focus:ring-2 focus:ring-blue-400" />
          <input type="number" placeholder="Min" min="0" max="59" value={endMinute}
            onChange={(e) => setEndMinute(e.target.value)}
            className="w-20 border border-gray-300 rounded-lg px-2 py-2 focus:ring-2 focus:ring-blue-400" />
          <select value={endMeridian} onChange={(e) => setEndMeridian(e.target.value)}
            className="border border-gray-300 rounded-lg px-2 py-2 focus:ring-2 focus:ring-blue-400">
            <option>AM</option><option>PM</option>
          </select>
        </div>
      </div>

      <button type="submit" disabled={loading}
        className={`mt-6 text-white px-6 py-2 rounded-lg transition ${
          loading ? "bg-gray-400 cursor-not-allowed" : "bg-blue-600 hover:bg-blue-700"
        }`}>
        {loading ? "Adding..." : "Add Exam"}
      </button>
    </form>
  );
}
