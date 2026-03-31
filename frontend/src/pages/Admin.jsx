import { useEffect, useMemo, useState } from "react";
import { api, formatINR } from "../api";

const initialForm = {
  name: "",
  description: "",
  price: "",
  stock: "",
  category: "Anime",
  tag: "",
  isPremium: false,
  premiumNote: "",
  isAvailable: true
};

const statusOptions = ["Pending", "Confirmed", "Packed", "Delivered"];
const categoryOptions = ["Anime", "Motivational", "Nature", "Tech", "Kawaii", "Gaming", "Aesthetic", "Other"];
const tagOptions = ["", "hot", "new", "low"];

const Admin = () => {
  const [token, setToken] = useState(() => localStorage.getItem("pasteup-admin-token") || localStorage.getItem("stickerdrop-admin-token") || "");
  const [credentials, setCredentials] = useState({ username: "", password: "" });
  const [stickers, setStickers] = useState([]);
  const [orders, setOrders] = useState([]);
  const [form, setForm] = useState(initialForm);
  const [file, setFile] = useState(null);
  const [editingId, setEditingId] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const authHeaders = useMemo(() => ({ Authorization: `Bearer ${token}` }), [token]);

  const loadAdminData = async () => {
    if (!token) return;

    setLoading(true);
    try {
      const [{ data: stickerData }, { data: orderData }] = await Promise.all([
        api.get("/stickers/admin/all", { headers: authHeaders }),
        api.get("/orders", { headers: authHeaders })
      ]);
      setStickers(stickerData);
      setOrders(orderData);
    } catch (apiError) {
      setError(apiError.response?.data?.message || "Failed to load admin data");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAdminData();
  }, [token]);

  const login = async (event) => {
    event.preventDefault();
    setError("");

    try {
      const { data } = await api.post("/admin/login", credentials);
      localStorage.setItem("pasteup-admin-token", data.token);
      setToken(data.token);
    } catch (apiError) {
      setError(apiError.response?.data?.message || "Login failed");
    }
  };

  const handleStickerSubmit = async (event) => {
    event.preventDefault();
    setError("");

    const payload = new FormData();
    Object.entries(form).forEach(([key, value]) => payload.append(key, value));
    if (file) payload.append("image", file);

    try {
      if (editingId) {
        await api.put(`/stickers/${editingId}`, payload, { headers: authHeaders });
      } else {
        await api.post("/stickers", payload, { headers: authHeaders });
      }

      setForm(initialForm);
      setFile(null);
      setEditingId("");
      await loadAdminData();
    } catch (apiError) {
      setError(apiError.response?.data?.message || "Failed to save sticker");
    }
  };

  const editSticker = (sticker) => {
    setEditingId(sticker._id);
    setForm({
      name: sticker.name,
      description: sticker.description || "",
      price: sticker.price,
      stock: sticker.stock,
      category: sticker.category,
      tag: sticker.tag || "",
      isPremium: Boolean(sticker.isPremium),
      premiumNote: sticker.premiumNote || "",
      isAvailable: sticker.isAvailable
    });
  };

  const deleteSticker = async (id) => {
    try {
      await api.delete(`/stickers/${id}`, { headers: authHeaders });
      await loadAdminData();
    } catch (apiError) {
      setError(apiError.response?.data?.message || "Failed to delete sticker");
    }
  };

  const updateOrderStatus = async (id, status) => {
    try {
      await api.patch(`/orders/${id}/status`, { status }, { headers: authHeaders });
      await loadAdminData();
    } catch (apiError) {
      setError(apiError.response?.data?.message || "Failed to update order status");
    }
  };

  if (!token) {
    return (
      <main className="page">
        <section className="section-block admin-login">
          <h1>Admin Login</h1>
          <form className="checkout-form" onSubmit={login}>
            <input
              placeholder="Username"
              value={credentials.username}
              onChange={(event) => setCredentials((prev) => ({ ...prev, username: event.target.value }))}
              required
            />
            <input
              type="password"
              placeholder="Password"
              value={credentials.password}
              onChange={(event) => setCredentials((prev) => ({ ...prev, password: event.target.value }))}
              required
            />
            <button className="cta-btn" type="submit">Login</button>
            {error && <p className="error-text">{error}</p>}
          </form>
        </section>
      </main>
    );
  }

  const pendingCount = orders.filter((order) => order.status === "Pending").length;

  return (
    <main className="page">
      <section className="section-block">
        <div className="section-head">
          <h1>Admin Dashboard</h1>
          <button
            className="ghost-btn"
            onClick={() => {
              localStorage.removeItem("stickerdrop-admin-token");
              localStorage.removeItem("pasteup-admin-token");
              setToken("");
            }}
          >
            Logout
          </button>
        </div>

        <div className="stats-grid">
          <article className="stat-card"><h3>{stickers.length}</h3><p>Total Stickers</p></article>
          <article className="stat-card"><h3>{stickers.filter((item) => item.isPremium).length}</h3><p>Premium Stickers</p></article>
          <article className="stat-card"><h3>{orders.length}</h3><p>Total Orders</p></article>
          <article className="stat-card"><h3>{pendingCount}</h3><p>Pending Orders</p></article>
        </div>
      </section>

      <section className="section-block admin-grid">
        <div>
          <h2>Sticker Manager</h2>
          <form className="checkout-form" onSubmit={handleStickerSubmit}>
            <input value={form.name} onChange={(event) => setForm((prev) => ({ ...prev, name: event.target.value }))} placeholder="Name" required />
            <textarea value={form.description} onChange={(event) => setForm((prev) => ({ ...prev, description: event.target.value }))} placeholder="Description" rows={3} />
            <input type="number" value={form.price} onChange={(event) => setForm((prev) => ({ ...prev, price: event.target.value }))} placeholder="Price" required />
            <input type="number" value={form.stock} onChange={(event) => setForm((prev) => ({ ...prev, stock: event.target.value }))} placeholder="Stock" required />
            <select value={form.category} onChange={(event) => setForm((prev) => ({ ...prev, category: event.target.value }))}>
              {categoryOptions.map((option) => <option key={option} value={option}>{option}</option>)}
            </select>
            <select value={form.tag} onChange={(event) => setForm((prev) => ({ ...prev, tag: event.target.value }))}>
              {tagOptions.map((option) => <option key={option || "none"} value={option}>{option || "No tag"}</option>)}
            </select>
            <label className="inline-check">
              <input
                type="checkbox"
                checked={form.isPremium}
                onChange={(event) => setForm((prev) => ({ ...prev, isPremium: event.target.checked }))}
              />
              Mark as Premium
            </label>
            <input
              value={form.premiumNote}
              onChange={(event) => setForm((prev) => ({ ...prev, premiumNote: event.target.value }))}
              placeholder="Premium note (e.g. Holographic finish, A3 size)"
            />
            <input type="file" accept="image/*" onChange={(event) => setFile(event.target.files?.[0] || null)} />
            <button className="cta-btn" type="submit">{editingId ? "Update Sticker" : "Add Sticker"}</button>
          </form>

          <div className="table-list">
            {stickers.map((sticker) => (
              <div key={sticker._id} className="table-row">
                <div>
                  <strong>{sticker.name}</strong>
                  <p>{formatINR(sticker.price)} | Stock: {sticker.stock} {sticker.isPremium ? "| Premium" : ""}</p>
                </div>
                <div className="inline-actions">
                  <button onClick={() => editSticker(sticker)}>Edit</button>
                  <button onClick={() => deleteSticker(sticker._id)}>Delete</button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h2>Order Manager</h2>
          {loading ? <p>Loading orders...</p> : null}
          <div className="table-list">
            {orders.map((order) => (
              <div key={order._id} className="table-row">
                <div>
                  <strong>{order.orderId}</strong>
                  <p>{order.customerName} | {formatINR(order.totalAmount)}</p>
                  <p>{order.paymentMethod} | {order.orderMethod}</p>
                </div>
                <select
                  value={order.status}
                  onChange={(event) => updateOrderStatus(order._id, event.target.value)}
                >
                  {statusOptions.map((status) => <option key={status} value={status}>{status}</option>)}
                </select>
              </div>
            ))}
          </div>
        </div>
      </section>

      {error && <p className="error-text page-error">{error}</p>}
    </main>
  );
};

export default Admin;
