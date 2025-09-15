import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchUsers } from "./features/userSlice";

function App() {
  const dispatch = useDispatch();
  const { users, loading, error } = useSelector((state) => state.users);

  useEffect(() => {
    dispatch(fetchUsers());
  }, [dispatch]);

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #74ebd5 0%, #9face6 100%)",
        fontFamily: "Segoe UI, Tahoma, Geneva, Verdana, sans-serif",
        padding: "30px",
      }}
    >
      <h1
        style={{
          textAlign: "center",
          color: "#222",
          marginBottom: "30px",
          fontSize: "2.2rem",
        }}
      >
        👥 User List
      </h1>

      {loading && (
        <p
          style={{
            textAlign: "center",
            fontSize: "1.2rem",
            color: "#444",
          }}
        >
          Loading users...
        </p>
      )}
      {error && (
        <p
          style={{
            textAlign: "center",
            color: "red",
            fontWeight: "bold",
          }}
        >
          {error}
        </p>
      )}

      {!loading && !error && (
        <ul
          style={{
            listStyle: "none",
            padding: 0,
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
            gap: "20px",
          }}
        >
          {users.map((user) => (
            <li
              key={user.id}
              style={{
                background: "#fff",
                padding: "20px",
                borderRadius: "12px",
                boxShadow: "0 4px 10px rgba(0, 0, 0, 0.1)",
                transition: "transform 0.2s, box-shadow 0.2s",
                cursor: "pointer",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-5px)";
                e.currentTarget.style.boxShadow =
                  "0 8px 20px rgba(0, 0, 0, 0.15)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow =
                  "0 4px 10px rgba(0, 0, 0, 0.1)";
              }}
            >
              <h2
                style={{
                  fontSize: "1.2rem",
                  color: "#333",
                  marginBottom: "8px",
                }}
              >
                {user.name}
              </h2>
              <p style={{ margin: 0, color: "#555", fontSize: "0.95rem" }}>
                ✉️ {user.email}
              </p>
              <p style={{ margin: 0, color: "#777", fontSize: "0.85rem" }}>
                📍 {user.address.city}
              </p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default App;
