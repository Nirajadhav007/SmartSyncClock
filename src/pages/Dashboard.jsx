import { useEffect, useState, useRef } from "react";

export default function Dashboard() {
  const [schedules, setSchedules] = useState([]);
  const [systemStatus, setSystemStatus] = useState("Active");
  const [lastSync, setLastSync] = useState("");
  const [currentExam, setCurrentExam] = useState(null);
  const [examStatus, setExamStatus] = useState("No Exams Today");

  const bellRef = useRef(null);

  // ✅ Load schedules from localStorage (shared with admin)
  useEffect(() => {
    const stored = localStorage.getItem("examSchedules");
    if (stored) setSchedules(JSON.parse(stored));
  }, []);

  // ✅ Sync Time (IST)
  const syncTime = () => {
    const nowIST = new Date().toLocaleString("en-US", {
      timeZone: "Asia/Kolkata",
    });
    setLastSync(nowIST);
    updateExamStatus();
  };

  // ✅ Determine Exam Status (Upcoming, Ongoing, Over)
  const updateExamStatus = () => {
    const now = new Date();
    const currentDay = now.toLocaleDateString("en-US", { weekday: "long" });
    const currentTime = now.getHours() * 60 + now.getMinutes();

    const todayExams = schedules.filter((exam) => exam.day === currentDay);

    if (todayExams.length === 0) {
      setCurrentExam(null);
      setExamStatus("No Exams Today");
      return;
    }

    let foundExam = null;
    let status = "No Exams Today";

    todayExams.forEach((exam) => {
      const [sH, sM] = exam.startTime.split(":").map(Number);
      const [eH, eM] = exam.endTime.split(":").map(Number);
      const startMins = sH * 60 + sM;
      const endMins = eH * 60 + eM;

      if (currentTime < startMins) {
        foundExam = exam;
        status = "Upcoming Exam";
      } else if (currentTime >= startMins && currentTime <= endMins) {
        foundExam = exam;
        status = "Ongoing Exam";
      } else if (currentTime > endMins) {
        foundExam = exam;
        status = "Exam Over";
      }
    });

    setCurrentExam(foundExam);
    setExamStatus(status);

    // 🔔 Auto-trigger bell when exam ends
    if (status === "Exam Over" && bellRef.current) {
      bellRef.current.play().catch((err) =>
        console.warn("Bell playback failed:", err)
      );
    }
  };

  // ✅ Auto-refresh every 1 minute
  useEffect(() => {
    updateExamStatus();
    const timer = setInterval(updateExamStatus, 60000);
    return () => clearInterval(timer);
  }, [schedules]);

  // 🔄 Reset System (Demo)
  const resetSystem = () => {
    alert("System has been reset!");
  };

  return (
    <div className="min-h-screen bg-gradient-to-r from-blue-50 to-indigo-100 p-10">
      {/* Hidden Bell Audio */}
      <audio
        ref={bellRef}
        src="https://actions.google.com/sounds/v1/alarms/alarm_clock.ogg"
        preload="auto"
      />

      <h1 className="text-4xl font-extrabold text-center text-blue-800 mb-10 drop-shadow-lg">
        Walchand College of Engineering — Exam Dashboard
      </h1>

      <div className="max-w-4xl mx-auto bg-white shadow-2xl rounded-2xl p-10 border border-gray-200">
        {/* System Status */}
        <h2 className="text-2xl font-semibold mb-4 text-gray-800">
          System Status
        </h2>
        <p className="text-green-600 font-medium mb-8 text-lg">
          {systemStatus}
        </p>

        {/* Exam Details */}
        <h2 className="text-2xl font-semibold mb-4 text-gray-800">
          Exam Details
        </h2>

        {currentExam ? (
          <div
            className={`p-6 rounded-xl text-lg font-medium ${
              examStatus === "Upcoming Exam"
                ? "bg-yellow-100 border-l-8 border-yellow-500 text-yellow-800"
                : examStatus === "Ongoing Exam"
                ? "bg-green-100 border-l-8 border-green-600 text-green-900"
                : "bg-red-100 border-l-8 border-red-600 text-red-900"
            } mb-8 shadow-md`}
          >
            <h3 className="text-2xl font-bold mb-2">{examStatus}</h3>
            <p>
              {currentExam.subject} — {formatTime(currentExam.startTime)} to{" "}
              {formatTime(currentExam.endTime)}
            </p>
          </div>
        ) : (
          <p className="text-gray-600 mb-6 text-lg">No Exams Scheduled Today</p>
        )}

        {/* Last Sync */}
        <h2 className="text-2xl font-semibold mb-2 text-gray-800">Last Sync</h2>
        <p className="text-gray-700 mb-8 text-lg">
          {lastSync ? lastSync : "Not synced yet"}
        </p>

        {/* Control Buttons */}
        <div className="flex flex-wrap justify-center gap-8 mt-8">
          <button
            onClick={syncTime}
            className="bg-blue-600 hover:bg-blue-700 text-white font-semibold text-lg px-10 py-4 rounded-xl shadow-lg hover:shadow-2xl transform hover:scale-105 transition-all duration-300"
          >
            🔄 Sync Time
          </button>

          <button
            className="bg-yellow-500 hover:bg-yellow-600 text-white font-semibold text-lg px-10 py-4 rounded-xl shadow-lg hover:shadow-2xl transform hover:scale-105 transition-all duration-300"
            onClick={() =>
              bellRef.current?.play().catch(() => alert("Bell failed!"))
            }
          >
            🔔 Trigger Bell
          </button>

          <button
            onClick={resetSystem}
            className="bg-red-600 hover:bg-red-700 text-white font-semibold text-lg px-10 py-4 rounded-xl shadow-lg hover:shadow-2xl transform hover:scale-105 transition-all duration-300"
          >
            ♻ Reset System
          </button>
        </div>

        {/* Footer */}
        <footer className="text-center text-gray-600 text-sm mt-12 border-t pt-4">
          © 2025 Walchand College of Engineering, Sangli — Exam Automation System
        </footer>
      </div>
    </div>
  );
}

// 🕒 Convert HH:mm → AM/PM
function formatTime(timeStr) {
  if (!timeStr) return "";
  const [hour, minute] = timeStr.split(":").map(Number);
  const date = new Date();
  date.setHours(hour);
  date.setMinutes(minute);
  return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}