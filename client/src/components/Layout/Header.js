import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Modal, message } from "antd";

const Header = () => {
  const [loginUser, setLoginUser] = useState(null);
  const navigate = useNavigate();

  // Load user data on mount
  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user"));
    setLoginUser(user || null);
  }, []);

  // Enhanced logout handler
  const logoutHandler = () => {
    Modal.confirm({
      title: "Confirm Logout",
      content: "Are you sure you want to sign out?",
      okText: "Logout",
      cancelText: "Cancel",
      onOk: () => {
        localStorage.removeItem("user");
        localStorage.removeItem("token");
        message.success("Logged out successfully");
        navigate("/login", { replace: true });  // Force redirect and prevent back navigation
        window.location.reload();  // Ensure all states are cleared
      },
    });
  };

  return (
    <nav className="navbar navbar-expand-lg bg-light">
      <div className="container-fluid">
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarTogglerDemo01"
        >
          <span className="navbar-toggler-icon" />
        </button>

        <div className="collapse navbar-collapse" id="navbarTogglerDemo01">
          <Link className="navbar-brand" to="/">
            Expense Management
          </Link>

          <ul className="navbar-nav ms-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <span className="nav-link">
                {loginUser ? `Welcome, ${loginUser.name}` : "Guest"}
              </span>
            </li>
            
            {loginUser && (
              <li className="nav-item">
                <button
                  className="btn btn-outline-danger ms-2"
                  onClick={logoutHandler}
                >
                  Logout
                </button>
              </li>
            )}
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Header;