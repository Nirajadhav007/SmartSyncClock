import { useEffect, useState } from "react";

export default function ScheduleTable() {
  const [schedules, setSchedules] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchList = async () => {
    try {
      const res = await fetch(`http://${window.location.hostname}/api/list`);
      const data = await res.json();
      // Normalize shape expected by your table
      const normalized = data.map((e) => ({
        subject: e.subject,
        day: e.day,
        time: `${e.startTime} - ${e.endTime}`,
      }));
      setSchedules(normalized);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchList();
    // listen for "exam-added" events fired by AddScheduleForm
    const handler = () => fetchList();
    window.addEventListener("exam-added", handler);
    return () => window.removeEventListener("exam-added", handler);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden">
      <table className="w-full text-left border-collapse">
        <thead className="bg-blue-600 text-white">
          <tr>
            <th className="p-3">#</th>
            <th className="p-3">Subject</th>
            <th className="p-3">Time</th>
            <th className="p-3">Day</th>
          </tr>
        </thead>
        <tbody>
          {loading ? (
            <tr><td colSpan="4" className="p-6 text-center">Loading…</td></tr>
          ) : schedules.length > 0 ? (
            schedules.map((s, i) => (
              <tr key={i} className="hover:bg-blue-50 border-b transition duration-150">
                <td className="p-3 font-semibold text-gray-700">{i + 1}</td>
                <td className="p-3 text-gray-700">{s.subject}</td>
                <td className="p-3 text-gray-700">{s.time}</td>
                <td className="p-3 text-gray-700">{s.day}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="4" className="text-center p-6 text-gray-500 italic">
                No exams scheduled yet.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
