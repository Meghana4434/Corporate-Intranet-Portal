import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  useNavigate,
} from "react-router-dom";
import Login from "./Login";
import EmployeeDirectory from "./EmployeeDirectory";
import Recognition from "./Recognition";
import Events from "./Events";
import AdminDashboard from "./AdminDashboard";
import Gallery from "./Gallery";
import KnowledgeBase from "./KnowledgeBase";
import Notifications from "./Notifications";
import Profile from "./Profile";
import LeaveRequest from "./LeaveRequest";
import Attendance from "./Attendance";
import Payroll from "./Payroll";
import Tasks from "./Tasks";
import News from "./News";
import Feedback from "./Feedback";
import Departments from "./Departments";
import ContactHR from "./ContactHR";
import MeetingScheduler from "./MeetingScheduler";
import Training from "./Training";


function Dashboard() {
  const navigate = useNavigate();

  return (
    <div className="p-8">
      <h1 className="text-4xl font-bold">
        Employee Dashboard
      </h1>

      <p className="mt-4 text-gray-600">
        Welcome to the Corporate Intranet Portal.
      </p>

      {/* Statistics Cards */}
      <div className="grid md:grid-cols-3 lg:grid-cols-6 gap-6 mt-8">
        <div className="bg-white p-6 rounded-xl shadow-lg">
          <h3 className="text-gray-500">Employees</h3>
          <p className="text-3xl font-bold">500</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-lg">
          <h3 className="text-gray-500">Projects</h3>
          <p className="text-3xl font-bold">35</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-lg">
          <h3 className="text-gray-500">Events</h3>
          <p className="text-3xl font-bold">12</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-lg">
          <h3 className="text-gray-500">Awards</h3>
          <p className="text-3xl font-bold">24</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-lg">
          <h3 className="text-gray-500">Departments</h3>
          <p className="text-3xl font-bold">4</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-lg">
          <h3 className="text-gray-500">Meetings</h3>
          <p className="text-3xl font-bold">8</p>
        </div>
      </div>

      {/* Latest Announcements */}
      <div className="bg-white p-6 rounded-xl shadow-lg mt-8">
        <h2 className="text-2xl font-semibold mb-4">
          Latest Announcements
        </h2>

        <ul className="space-y-2">
          <li>📢 Quarterly Townhall Meeting</li>
          <li>📢 Hackathon Registration Open</li>
          <li>📢 New Office Inauguration</li>
        </ul>
      </div>

      {/* Upcoming Meetings */}
      <div className="bg-white p-6 rounded-xl shadow-lg mt-8">
        <h2 className="text-2xl font-semibold mb-4">
          Upcoming Meetings
        </h2>

        <ul className="space-y-2">
          <li>📅 Team Sync Meeting - 15 June 2026</li>
          <li>📅 HR Review Meeting - 18 June 2026</li>
          <li>📅 Project Demo Meeting - 20 June 2026</li>
        </ul>
      </div>

      {/* Company News */}
      <div className="bg-white p-6 rounded-xl shadow-lg mt-8">
        <h2 className="text-2xl font-semibold mb-4">
          Company News
        </h2>

        <ul className="space-y-2">
          <li>📰 New Hyderabad Branch Opened</li>
          <li>📰 Employee Wellness Program Launched</li>
          <li>📰 Annual Hackathon Winners Announced</li>
        </ul>
      </div>

      {/* Quick Links */}
      <div className="bg-white p-6 rounded-xl shadow-lg mt-8">
        <h2 className="text-2xl font-semibold mb-4">
          Quick Links
        </h2>

        <div className="flex flex-wrap gap-4">
          <button
            onClick={() => navigate("/leave")}
            className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
          >
            Apply Leave
          </button>

          <button
            onClick={() => navigate("/payroll")}
            className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600"
          >
            View Payroll
          </button>

          <button
            onClick={() => navigate("/contacthr")}
            className="bg-purple-500 text-white px-4 py-2 rounded hover:bg-purple-600"
          >
            Contact HR
          </button>

          <button className="mt-10 w-full bg-red-500 px-4 py-2 rounded hover:bg-red-600"
          >
            Logout
          </button>

          <button
            onClick={() => navigate("/training")}
            className="bg-orange-500 text-white px-4 py-2 rounded hover:bg-orange-600"
          >
            Training Portal
          </button>
        </div>
      </div>
    </div>
  );
}
function App() {
  return (
    <BrowserRouter>
      <div className="flex min-h-screen">
        {/* Sidebar */}
        <div className="w-64 bg-slate-900 text-white p-6">
          <div className="text-center mb-8">
            <div className="w-20 h-20 bg-blue-600 rounded-full flex items-center justify-center mx-auto text-3xl font-bold">
              CP
            </div>

            <h2 className="text-2xl font-bold mt-4">
              Corporate Portal
            </h2>
          </div>

          <div className="space-y-4">
            <Link
              to="/"
              className="block hover:text-blue-400"
            >
              🏠 Dashboard
            </Link>

            <Link
              to="/meetings"
              className="block hover:text-blue-400"
            >
              📅 Meeting Scheduler
            </Link>

            <Link
              to="/employees"
              className="block hover:text-blue-400"
            >
              👥 Employee Directory
            </Link>

            <Link
              to="/profile"
              className="block hover:text-blue-400"
            >
              👤 My Profile
            </Link>

            <Link
              to="/contacthr"
              className="block hover:text-blue-400"
            >
              📞 Contact HR
            </Link>
            <Link
              to="/departments"
              className="block hover:text-blue-400"
            >
              🏢 Departments
            </Link>

            <Link
              to="/tasks"
              className="block hover:text-blue-400"
            >
              📌 Tasks
            </Link>

            <Link
              to="/recognition"
              className="block hover:text-blue-400"
            >
              🏆 Recognition
            </Link>

            <Link
              to="/feedback"
              className="block hover:text-blue-400"
            >
              💬 Feedback
            </Link>

            <Link
              to="/events"
              className="block hover:text-blue-400"
            >
              📅 Events
            </Link>

            <Link
              to="/news"
              className="block hover:text-blue-400"
            >
              📰 Company News
            </Link>

            <Link
              to="/gallery"
              className="block hover:text-blue-400"
            >
              🖼 Gallery
            </Link>

            <Link
              to="/payroll"
              className="block hover:text-blue-400"
            >
              💰 Payroll
            </Link>

            <Link
              to="/admin"
              className="block hover:text-blue-400"
            >
              ⚙️ Admin Dashboard
            </Link>
            
            <Link
              to="/knowledge"
              className="block hover:text-blue-400"
            >
              📚 Knowledge Base
            </Link>
            <Link
              to="/login"
              className="block hover:text-blue-400"
            >
              🔐 Login
            </Link>
            
            <Link
              to="/training"
              className="block hover:text-blue-400"
            >
              🎓 Training
            </Link>

            <Link
              to="/attendance"
              className="block hover:text-blue-400"
            >
              📋 Attendance
            </Link>

            <Link
              to="/leave"
              className="block hover:text-blue-400"
            >
              📝 Leave Request
            </Link>
          </div>

          <button className="mt-10 w-full bg-red-500 px-4 py-2 rounded hover:bg-red-600">
            Logout
          </button>
        </div>

        {/* Main Content */}
        <div className="flex-1 bg-gray-100">
          <Routes>
            <Route path="/" element={<Dashboard />} />

            <Route
              path="/employees"
              element={<EmployeeDirectory />}
            />

            <Route
              path="/profile"
              element={<Profile />}
            />

            <Route
              path="/meetings"
              element={<MeetingScheduler />}
            />

            <Route
              path="/training"
              element={<Training />}
            />

            <Route
              path="/contacthr"
              element={<ContactHR />}
            />

            <Route
              path="/departments"
              element={<Departments />}
            />

            <Route
              path="/news"
              element={<News />}
            />

            <Route
              path="/feedback"
              element={<Feedback />}
            />

            <Route
            path="/tasks"
            element={<Tasks />}
            />

            <Route
              path="/recognition"
              element={<Recognition />}
            />

            <Route
              path="/payroll"
              element={<Payroll />}
            />

            <Route
              path="/events"
              element={<Events />}
            />

            <Route
              path="/gallery"
              element={<Gallery />}
            />

            <Route
              path="/admin"
              element={<AdminDashboard />}
            />

            <Route
              path="/knowledge"
              element={<KnowledgeBase />}
            />

            <Route
              path="/login"
              element={<Login />}
            />

            <Route
              path="/attendance"
              element={<Attendance />}
            />

            <Route
              path="/leave"
              element={<LeaveRequest />}
              />

          </Routes>
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;