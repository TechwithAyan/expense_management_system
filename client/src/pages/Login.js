import React, { useState, useEffect } from "react";
import { Form, Input, message } from "antd";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

const Login = () => {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  // Dynamically set API URL
  const apiUrl = process.env.REACT_APP_API_URL || 'http://localhost:8080';

  const submitHandler = async (values) => {
    try {
      setLoading(true);
      const { data } = await axios.post(`${apiUrl}/api/v1/users/login`, values);
      if (data.success) {
        message.success("Login successful");
        localStorage.setItem("user", JSON.stringify(data.user));
        localStorage.setItem("token", data.token);
        navigate("/", { replace: true });
        window.location.reload();
      }
    } catch (error) {
      message.error(
        error.response?.data?.message || "Invalid credentials or server error"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (localStorage.getItem("user")) {
      navigate("/", { replace: true });
    }
  }, [navigate]);

  return (
    <div style={{
      display: "flex",
      minHeight: "100vh",
      background: "linear-gradient(135deg, #6a11cb 0%, #2575fc 100%)",
      padding: "20px",
      fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
      justifyContent: "center",
      alignItems: "center"
    }}>
      <div style={{
        display: "flex",
        width: "100%",
        maxWidth: "1000px",
        height: "600px",
        background: "white",
        borderRadius: "20px",
        overflow: "hidden",
        boxShadow: "0 15px 30px rgba(0,0,0,0.2)"
      }}>
        {/* Image Section - Left Side */}
        <div style={{
          flex: 1,
          background: "linear-gradient(rgba(106, 17, 203, 0.7), rgba(37, 117, 252, 0.7))",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          padding: "40px",
          color: "white",
          textAlign: "center",
          position: "relative"
        }}>
          <div style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: "#f0f2f5",
            opacity: 0.2
          }} />
          
          <div style={{
            background: "white",
            width: "100px",
            height: "100px",
            borderRadius: "50%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            marginBottom: "30px",
            zIndex: 1
          }}>
            <div style={{
              width: "80px",
              height: "80px",
              background: "linear-gradient(135deg, #6a11cb 0%, #2575fc 100%)",
              borderRadius: "50%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "40px",
              fontWeight: "bold",
              color: "white"
            }}>
              $
            </div>
          </div>
          
          <h1 style={{ 
            fontSize: "32px", 
            margin: "10px 0", 
            fontWeight: 700,
            zIndex: 1
          }}>
            EXPENSE MANAGEMENT
          </h1>
          
          <p style={{ 
            fontSize: "18px", 
            maxWidth: "400px",
            color: "#000",  // Black text as requested
            fontWeight: 500,
            background: "rgba(255, 255, 255, 0.85)",
            padding: "10px 20px",
            borderRadius: "8px",
            zIndex: 1,
            marginTop: "15px"
          }}>
            Track, manage, and optimize your expenses effortlessly
          </p>
        </div>
        
        {/* Form Section - Right Side */}
        <div style={{
          flex: 1,
          padding: "60px 50px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center"
        }}>
          <h2 style={{ 
            textAlign: "center", 
            marginBottom: "40px", 
            fontSize: "28px", 
            color: "#2c3e50",
            fontWeight: 600
          }}>
            Login to Your Account
          </h2>
          
          <Form
            layout="vertical"
            onFinish={submitHandler}
            initialValues={{ remember: true }}
          >
            <Form.Item
              label="Email"
              name="email"
              rules={[
                { required: true, message: "Please input your email!" },
                { type: "email", message: "Invalid email format" },
              ]}
            >
              <Input 
                placeholder="test@test.com" 
                size="large"
                style={{ 
                  padding: "15px", 
                  borderRadius: "8px",
                  border: "1px solid #ddd",
                  fontSize: "16px"
                }}
              />
            </Form.Item>

            <Form.Item
              label="Password"
              name="password"
              rules={[{ required: true, message: "Please input your password!" }]}
            >
              <Input.Password 
                placeholder="••••••••" 
                size="large"
                style={{ 
                  padding: "15px", 
                  borderRadius: "8px",
                  border: "1px solid #ddd",
                  fontSize: "16px"
                }}
              />
            </Form.Item>

            <div style={{ 
              display: "flex", 
              justifyContent: "space-between", 
              alignItems: "center",
              marginTop: "30px",
              flexWrap: "wrap"
            }}>
              <Link to="/register" style={{ 
                color: "#3498db", 
                fontWeight: "500",
                marginBottom: "10px",
                fontSize: "15px"
              }}>
                Not a user? Click Here to register!
              </Link>
              <button 
                style={{ 
                  background: "linear-gradient(135deg, #6a11cb 0%, #2575fc 100%)",
                  border: "none",
                  color: "white",
                  padding: "15px 35px",
                  borderRadius: "8px",
                  fontWeight: "600",
                  fontSize: "16px",
                  cursor: "pointer",
                  transition: "all 0.3s",
                  opacity: loading ? 0.7 : 1,
                  minWidth: "120px",
                  boxShadow: "0 4px 10px rgba(37, 117, 252, 0.3)"
                }}
                type="submit"
                disabled={loading}
                onMouseOver={e => !loading && (e.target.style.transform = "translateY(-2px)")}
                onMouseOut={e => !loading && (e.target.style.transform = "translateY(0)")}
              >
                {loading ? (
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <div style={{
                      width: "16px",
                      height: "16px",
                      borderRadius: "50%",
                      border: "2px solid rgba(255,255,255,0.3)",
                      borderTopColor: "white",
                      animation: "spin 1s linear infinite",
                      marginRight: "8px"
                    }}></div>
                    Logging in...
                  </div>
                ) : "Login"}
              </button>
            </div>
          </Form>
        </div>
      </div>
      
      <style>{`
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
        
        /* Responsive adjustments */
        @media (max-width: 900px) {
          .container {
            flex-direction: column;
            height: auto;
          }
          
          .image-section {
            min-height: 300px;
          }
          
          .form-section {
            padding: 40px 30px;
          }
        }
        
        @media (max-width: 768px) {
          .login-container {
            padding: 10px;
          }
          .image-section {
            padding: 20px 10px;
          }
          .form-section {
            padding: 30px 20px;
          }
          h1 {
            font-size: 24px;
          }
        }
        
        @media (max-width: 480px) {
          .flex-container {
            flex-direction: column;
          }
          .image-section {
            padding: 15px 10px;
          }
          .form-section {
            padding: 20px 15px;
          }
        }
      `}</style>
    </div>
  );
};

export default Login;