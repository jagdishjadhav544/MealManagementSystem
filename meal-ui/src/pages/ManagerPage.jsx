import { useState, useEffect } from "react";
import api from "../api/axios";
import Navbar from "../components/Navbar";
import { formatDate } from "../utils/formatDate";

function ManagerPage() {
  const [date, setDate] = useState("");
  const [data, setData] = useState(null);
  const [wasteDate, setWasteDate] = useState("");
  const [preparedQty, setPreparedQty] = useState("");
  const [eatenQty, setEatenQty] = useState("");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [report, setReport] = useState(null);
  const [menuDate, setMenuDate] = useState("");
  const [menuItems, setMenuItems] = useState("");
  const [loading, setLoading] = useState({});
  const [menus, setMenus] = useState([]);
  const [showMenuModal, setShowMenuModal] = useState(false);
  const [isEditing, setIsEditing] = useState(false);

  // Set loading flag for one button
  const setBusy = (key, value) => {
    setLoading((prev) => ({ ...prev, [key]: value }));
  };

  const getHeadcount = async () => {
    if (!date) {
      alert("Please select a date");
      return;
    }

    setBusy("headcount", true);
    try {
      const res = await api.get(`/meal/headcount/${date}`);
      setData(res.data);
    } catch (err) {
      console.log(err);
      alert("Could not load headcount");
    } finally {
      setBusy("headcount", false);
    }
  };

  // Waste entry
  const saveWaste = async () => {
    if (!wasteDate || !preparedQty || eatenQty === "") {
      alert("Please fill all fields");
      return;
    }

    setBusy("waste", true);
    try {
      await api.post("/waste", {
        date: wasteDate,
        preparedQty: Number(preparedQty),
        eatenQty: Number(eatenQty),
      });
      alert("Waste entry saved");
    } catch (err) {
      console.log(err);
      alert(err.response?.data || "Could not save waste entry");
    } finally {
      setBusy("waste", false);
    }
  };

  // Waste report
  const getReport = async () => {
    if (!fromDate || !toDate) {
      alert("Please select both dates");
      return;
    }

    setBusy("report", true);
    try {
      const res = await api.get("/waste/report", {
        params: { from: fromDate, to: toDate },
      });
      setReport(res.data);
    } catch (err) {
      console.log(err);
      alert(err.response?.data || "Could not load report");
    } finally {
      setBusy("report", false);
    }
  };

  // Load all menus
  const loadMenus = async () => {
    try {
      const res = await api.get("/menu");
      setMenus(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  // Load the menu list when the page opens
  useEffect(() => {
    loadMenus();
  }, []);

  // Menu add / update
  const saveMenu = async () => {
    if (!menuDate || !menuItems) {
      alert("Please fill date and menu items");
      return;
    }

    setBusy("menu", true);
    try {
      const res = await api.post("/menu", { date: menuDate, items: menuItems });
      alert(res.data); // "Menu added" or "Menu updated"
      loadMenus();
      setShowMenuModal(false);
    } catch (err) {
      console.log(err);
      alert(err.response?.data || "Could not save menu");
    } finally {
      setBusy("menu", false);
    }
  };

  // Delete menu
  const deleteMenu = async (menuDate) => {
    if (!window.confirm("Delete the menu for this date?")) return;

    try {
      const dateOnly = menuDate.split("T")[0];
      const res = await api.delete(`/menu/${dateOnly}`);
      alert(res.data);
      loadMenus();
    } catch (err) {
      console.log(err);
      alert(err.response?.data || "Could not delete menu");
    }
  };

  // Open modal in Add mode
  const openAddModal = () => {
    setMenuDate("");
    setMenuItems("");
    setIsEditing(false);
    setShowMenuModal(true);
  };

  // Open modal in Edit mode
  const openEditModal = (m) => {
    setMenuDate(m.date.split("T")[0]);
    setMenuItems(m.items);
    setIsEditing(true);
    setShowMenuModal(true);
  };

  return (
    <div>
      <Navbar />
      <div className="container">
        <h2>Manager Dashboard</h2>
        <p className="muted">Manage menu, check headcount and track food waste.</p>

        {/* 1. All Menus (top) */}
        <div className="card">
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <h3 style={{ margin: 0 }}>All Menus</h3>
            <button style={{ margin: 0 }} onClick={openAddModal}>
              + Add Menu
            </button>
          </div>

          {menus.length === 0 ? (
            <div className="empty">No menus added yet.</div>
          ) : (
            <table>
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Items</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {menus.map((m) => (
                  <tr key={m.id}>
                    <td>{formatDate(m.date)}</td>
                    <td>{m.items}</td>
                    <td>
                      <button
                        className="outline"
                        style={{ margin: "0 6px 0 0" }}
                        onClick={() => openEditModal(m)}
                      >
                        Edit
                      </button>
                      <button
                        className="danger"
                        style={{ margin: 0 }}
                        onClick={() => deleteMenu(m.date)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>

        {/* 2. Waste Entry + Headcount side by side */}
        <div className="grid-2">
          {/* Waste Entry */}
          <div className="card">
            <h3>Waste Entry</h3>
            <label>Date</label>
            <input
              type="date"
              value={wasteDate}
              onChange={(e) => setWasteDate(e.target.value)}
            />
            <label>Prepared quantity</label>
            <input
              type="number"
              placeholder="e.g. 100"
              value={preparedQty}
              onChange={(e) => setPreparedQty(e.target.value)}
            />
            <label>Eaten quantity</label>
            <input
              type="number"
              placeholder="e.g. 85"
              value={eatenQty}
              onChange={(e) => setEatenQty(e.target.value)}
            />
            <button disabled={loading.waste} onClick={saveWaste}>
              {loading.waste ? "Saving..." : "Save Waste Entry"}
            </button>
          </div>

          {/* Headcount */}
          <div className="card">
            <h3>Headcount</h3>
            <label>Select date</label>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
            />
            <button disabled={loading.headcount} onClick={getHeadcount}>
              {loading.headcount ? "Loading..." : "Get Headcount"}
            </button>

            {data && (
              <div className="stats">
                <div className="stat">
                  <div className="value">{data.totalEmployees}</div>
                  <div className="label">Total employees</div>
                </div>
                <div className="stat">
                  <div className="value">{data.optedOut}</div>
                  <div className="label">Opted out</div>
                </div>
                <div className="stat highlight">
                  <div className="value">{data.headcount}</div>
                  <div className="label">Meals to prepare</div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* 3. Waste Report (full width) */}
        <div className="card">
          <h3>Waste Report</h3>
          <div className="grid-2">
            <div>
              <label>From</label>
              <input
                type="date"
                value={fromDate}
                onChange={(e) => setFromDate(e.target.value)}
              />
            </div>
            <div>
              <label>To</label>
              <input
                type="date"
                value={toDate}
                onChange={(e) => setToDate(e.target.value)}
              />
            </div>
          </div>
          <button disabled={loading.report} onClick={getReport}>
            {loading.report ? "Loading..." : "Get Report"}
          </button>

          {/* Empty state */}
          {report && report.days.length === 0 && (
            <div className="empty">No waste entries found for this date range.</div>
          )}

          {/* Report table */}
          {report && report.days.length > 0 && (
            <div>
              <table>
                <thead>
                  <tr>
                    <th>Date</th>
                    <th>Prepared</th>
                    <th>Eaten</th>
                    <th>Wasted</th>
                    <th>Waste %</th>
                  </tr>
                </thead>
                <tbody>
                  {report.days.map((d) => (
                    <tr key={d.date}>
                      <td>{formatDate(d.date)}</td>
                      <td>{d.preparedQty}</td>
                      <td>{d.eatenQty}</td>
                      <td>{d.wastedQty}</td>
                      <td>
                        <span
                          className={
                            d.wastePercent > 15 ? "badge red" : "badge green"
                          }
                        >
                          {d.wastePercent}%
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              <div className="stats">
                <div className="stat">
                  <div className="value">{report.totalPrepared}</div>
                  <div className="label">Total prepared</div>
                </div>
                <div className="stat">
                  <div className="value">{report.totalEaten}</div>
                  <div className="label">Total eaten</div>
                </div>
                <div className="stat">
                  <div className="value">{report.totalWasted}</div>
                  <div className="label">Total wasted</div>
                </div>
                <div className="stat highlight">
                  <div className="value">{report.totalWastePercent}%</div>
                  <div className="label">Waste</div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Add / Edit Menu modal */}
      {showMenuModal && (
        <div className="modal-overlay" onClick={() => setShowMenuModal(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h3>{isEditing ? "Edit Menu" : "Add Menu"}</h3>

            <label>Date</label>
            <input
              type="date"
              value={menuDate}
              disabled={isEditing}
              onChange={(e) => setMenuDate(e.target.value)}
            />

            <label>Menu items</label>
            <input
              type="text"
              placeholder="Dal, Rice, Roti, Sabzi"
              value={menuItems}
              onChange={(e) => setMenuItems(e.target.value)}
            />

            <button disabled={loading.menu} onClick={saveMenu}>
              {loading.menu ? "Saving..." : isEditing ? "Update" : "Save"}
            </button>
            <button className="outline" onClick={() => setShowMenuModal(false)}>
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default ManagerPage;