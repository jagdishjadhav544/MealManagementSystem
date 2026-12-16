import { useState,useEffect } from "react";
import api from "../api/axios";
import Navbar from "../components/Navbar";
import { formatDate } from "../utils/formatDate";

function EmployeePage() {
  const [date, setDate] = useState("");
  const [menu, setMenu] = useState(null);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState(null);

const loadStatus = async (selectedDate) => {
  try {
    const res = await api.get(`/meal/my-option/${selectedDate}`);
    setStatus(res.data.isOptedIn);
  } catch (err) {
    console.log(err);
    setStatus(null);
  }
};
// Load the status whenever the selected date changes
useEffect(() => {
  if (date) {
    loadStatus(date);
  } else {
    setStatus(null);
  }
}, [date]);

  const saveOption = async (isOptedIn) => {
    if (!date) {
      alert("Please select a date");
      return;
    }

    setLoading(true);
    try {
      await api.post("/meal/option", { date, isOptedIn });
      alert(isOptedIn ? "Marked as: having lunch" : "Marked as: not having lunch");
      loadStatus(date);
    } catch (err) {
      console.log(err);
      alert(err.response?.data || "Something went wrong");
    }finally{
      setLoading(false);
    }
  };

  const getMenu = async () => {
    if (!date) {
      alert("Please select a date");
      return;
    }

    setLoading(true);
    try {
      const res = await api.get(`/menu/${date}`);
      setMenu(res.data);
    } catch (err) {
      console.log(err);
      setMenu(null);
      alert(err.response?.data || "Could not load menu");
    }finally{
      setLoading(false);
    }
  };

  return (
  <div>
    <Navbar />
    <div className="container">
      <h2>Employee Dashboard</h2>
      <p className="muted">
        You are opted in for lunch by default. Select a date only if you will NOT have lunch.
      </p>

      <div className="grid-2">
        {/* Opt in / out */}
        <div className="card">
          <h3>Lunch Option</h3>
          <label>Select date</label>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />

          {/* Status badge: add it here */}
  {status !== null && (
    <p>
      Status:{" "}
      <span className={status ? "badge green" : "badge red"}>
        {status ? "Having lunch" : "Opted out"}
      </span>
    </p>
  )}

          <button className="danger" disabled={loading} onClick={() => saveOption(false)}>
  {loading ? "Saving..." : "I won't have lunch"}
</button>
<button className="success" disabled={loading} onClick={() => saveOption(true)}>
  {loading ? "Saving..." : "I will have lunch"}
</button>
          
          <p className="muted" style={{ marginTop: 14 }}>
            Changes are allowed until 6 PM on the previous day, and up to 14 days in advance.
          </p>
        </div>

        {/* Menu */}
        <div className="card">
          <h3>Menu</h3>
          <p className="muted">Uses the date selected in the Lunch Option card.</p>
         <button disabled={loading} onClick={getMenu}>
  {loading ? "Loading..." : "Show Menu"}
</button>

          {menu && (
            <div className="menu-box">
              <b>{formatDate(menu.date)}</b>
              <div>{menu.items}</div>
            </div>
          )}
        </div>
      </div>
    </div>
  </div>
);
}

export default EmployeePage;