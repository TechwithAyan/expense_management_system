import React, { useState, useEffect } from "react";
import { Form, Input, Button, Alert, message, Typography } from "antd";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

const { Title, Text } = Typography;

const Register = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [form] = Form.useForm();
  
  // Dynamically set API URL (match your login page)
  const apiUrl = process.env.REACT_APP_API_URL || 'http://localhost:8080';

  // Animation state for decorative elements
  const [animation, setAnimation] = useState(false);

  useEffect(() => {
    // Trigger animations after component mounts
    setTimeout(() => setAnimation(true), 100);
  }, []);

  const submitHandler = async (values) => {
    try {
      setLoading(true);
      setError(null);
      
      // Make actual API call to register endpoint
      const { data } = await axios.post(`${apiUrl}/api/v1/users/register`, {
        name: values.name,
        email: values.email,
        password: values.password
      });
      
      if (data.success) {
        message.success("Account created! Redirecting to login...");
        setTimeout(() => navigate("/login"), 1500);
      }
    } catch (err) {
      // Show detailed error message from backend
      const errorMessage = err.response?.data?.message || 
                           "Registration failed. Please try later.";
      setError(errorMessage);
      message.error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      minHeight: "100vh",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      backgroundImage: "linear-gradient(rgba(0, 0, 0, 0.6), url('https://images.unsplash.com/photo-1554224155-6726b3ff858f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1911&q=80')",
      backgroundSize: "cover",
      backgroundPosition: "center",
      backgroundAttachment: "fixed",
      padding: "20px",
      overflow: "hidden"
    }}>
      {/* Floating animated elements */}
      <div 
        style={{
          position: "absolute",
          top: "15%",
          left: "10%",
          width: 80,
          height: 80,
          borderRadius: "50%",
          background: "linear-gradient(135deg, #4b6cb7 0%, #182848 100%)",
          opacity: 0.2,
          animation: "float 8s ease-in-out infinite",
          animationDelay: "0.5s"
        }}
      />
      
      <div 
        style={{
          position: "absolute",
          bottom: "20%",
          right: "15%",
          width: 120,
          height: 120,
          borderRadius: "50%",
          background: "linear-gradient(135deg, #4b6cb7 0%, #182848 100%)",
          opacity: 0.15,
          animation: "float 10s ease-in-out infinite",
          animationDelay: "1s"
        }}
      />
      
      {/* Main form container - larger and more prominent */}
      <div 
        style={{
          width: "100%",
          maxWidth: 600,
          backgroundColor: "rgba(255, 255, 255, 0.95)",
          borderRadius: 24,
          boxShadow: "0 30px 60px rgba(0,0,0,0.35)",
          padding: "50px",
          position: "relative",
          overflow: "hidden",
          backdropFilter: "blur(10px)",
          border: "1px solid rgba(255, 255, 255, 0.3)",
          transform: animation ? "translateY(0)" : "translateY(30px)",
          opacity: animation ? 1 : 0,
          transition: "all 0.8s cubic-bezier(0.175, 0.885, 0.32, 1.275)"
        }}
      >
        {/* Decorative elements */}
        <div style={{
          position: "absolute",
          top: -40,
          right: -40,
          width: 150,
          height: 150,
          borderRadius: "50%",
          background: "linear-gradient(135deg, #4b6cb7 0%, #182848 100%)",
          opacity: 0.1
        }}></div>
        
        <div style={{
          position: "absolute",
          bottom: -60,
          left: -60,
          width: 220,
          height: 220,
          borderRadius: "50%",
          background: "linear-gradient(135deg, #4b6cb7 0%, #182848 100%)",
          opacity: 0.1
        }}></div>
        
        <div style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: "150%",
          height: "150%",
          background: "radial-gradient(circle, rgba(75,108,183,0.05) 0%, rgba(24,40,72,0) 70%)",
          zIndex: 0
        }}></div>
        
        {/* Content */}
        <div style={{ position: "relative", zIndex: 1 }}>
          <div style={{ textAlign: "center", marginBottom: 40 }}>
            <div style={{
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              marginBottom: 25,
              transform: animation ? "scale(1)" : "scale(0.8)",
              opacity: animation ? 1 : 0,
              transition: "all 0.5s ease 0.2s"
            }}>
              <div style={{
                width: 60,
                height: 60,
                borderRadius: 16,
                background: "linear-gradient(135deg, #4b6cb7 0%, #182848 100%)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                marginRight: 15,
                boxShadow: "0 8px 20px rgba(75, 108, 183, 0.3)",
                animation: "pulse 2s infinite"
              }}>
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 2L2 7L12 12L22 7L12 2Z" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M2 17L12 22L22 17" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M2 12L12 17L22 12" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <Title level={2} style={{ 
                margin: 0, 
                color: "#182848", 
                fontWeight: 700,
                background: "linear-gradient(to right, #4b6cb7, #182848)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent"
              }}>
                ExpensePro
              </Title>
            </div>
            
            <div style={{
              transform: animation ? "translateY(0)" : "translateY(20px)",
              opacity: animation ? 1 : 0,
              transition: "all 0.5s ease 0.3s"
            }}>
              <Title level={3} style={{ 
                marginBottom: 8, 
                color: "#182848", 
                fontWeight: 600,
                fontSize: "28px"
              }}>
                Create Your Account
              </Title>
              <Text style={{ 
                fontSize: "1.1rem",
                color: "#666",
                display: "block"
              }}>
                Join thousands managing expenses smarter
              </Text>
            </div>
          </div>
          
          {error && (
            <div style={{
              transform: animation ? "scale(1)" : "scale(0.9)",
              opacity: animation ? 1 : 0,
              transition: "all 0.4s ease 0.4s"
            }}>
              <Alert
                type="error"
                message="Registration Failed"
                description={error}
                showIcon
                closable
                style={{ 
                  marginBottom: 30,
                  borderRadius: 12,
                  borderLeft: "4px solid #ff4d4f"
                }}
                onClose={() => setError(null)}
              />
            </div>
          )}

          <Form form={form} layout="vertical" onFinish={submitHandler}>
            <div style={{
              transform: animation ? "translateY(0)" : "translateY(20px)",
              opacity: animation ? 1 : 0,
              transition: "all 0.5s ease 0.4s"
            }}>
              <Form.Item
                name="name"
                label={<Text style={{ fontWeight: 500, fontSize: "1.1rem", color: "#444" }}>Full Name</Text>}
                rules={[
                  { required: true, whitespace: true, message: "Please enter your name" },
                  { min: 3, message: "Minimum 3 characters" }
                ]}
              >
                <Input 
                  placeholder="John Doe" 
                  size="large" 
                  style={{ 
                    padding: "16px 18px", 
                    borderRadius: 14,
                    border: "1px solid #e0e0e0",
                    background: "#f9f9f9",
                    fontSize: "1.05rem",
                    transition: "all 0.3s"
                  }}
                  onFocus={(e) => e.target.style.boxShadow = "0 0 0 3px rgba(75, 108, 183, 0.2)"}
                  onBlur={(e) => e.target.style.boxShadow = "none"}
                />
              </Form.Item>
            </div>

            <div style={{
              transform: animation ? "translateY(0)" : "translateY(20px)",
              opacity: animation ? 1 : 0,
              transition: "all 0.5s ease 0.5s"
            }}>
              <Form.Item
                name="email"
                label={<Text style={{ fontWeight: 500, fontSize: "1.1rem", color: "#444" }}>Email</Text>}
                rules={[
                  { required: true, message: "Please enter your email" },
                  { type: "email", message: "Invalid email format" }
                ]}
              >
                <Input 
                  placeholder="your@email.com" 
                  size="large" 
                  style={{ 
                    padding: "16px 18px", 
                    borderRadius: 14,
                    border: "1px solid #e0e0e0",
                    background: "#f9f9f9",
                    fontSize: "1.05rem",
                    transition: "all 0.3s"
                  }}
                  onFocus={(e) => e.target.style.boxShadow = "0 0 0 3px rgba(75, 108, 183, 0.2)"}
                  onBlur={(e) => e.target.style.boxShadow = "none"}
                />
              </Form.Item>
            </div>

            <div style={{
              transform: animation ? "translateY(0)" : "translateY(20px)",
              opacity: animation ? 1 : 0,
              transition: "all 0.5s ease 0.6s"
            }}>
              <Form.Item
                name="password"
                label={<Text style={{ fontWeight: 500, fontSize: "1.1rem", color: "#444" }}>Password</Text>}
                rules={[
                  { required: true, message: "Please enter a password" },
                  { min: 8, message: "Minimum 8 characters" }
                ]}
                hasFeedback
              >
                <Input.Password 
                  placeholder="••••••••" 
                  size="large" 
                  style={{ 
                    padding: "16px 18px", 
                    borderRadius: 14,
                    border: "1px solid #e0e0e0",
                    background: "#f9f9f9",
                    fontSize: "1.05rem",
                    transition: "all 0.3s"
                  }}
                  onFocus={(e) => e.target.style.boxShadow = "0 0 0 3px rgba(75, 108, 183, 0.2)"}
                  onBlur={(e) => e.target.style.boxShadow = "none"}
                />
              </Form.Item>
            </div>

            <div style={{
              transform: animation ? "translateY(0)" : "translateY(20px)",
              opacity: animation ? 1 : 0,
              transition: "all 0.5s ease 0.7s"
            }}>
              <Form.Item
                name="confirm"
                label={<Text style={{ fontWeight: 500, fontSize: "1.1rem", color: "#444" }}>Confirm Password</Text>}
                dependencies={['password']}
                rules={[
                  { required: true, message: "Please confirm password" },
                  ({ getFieldValue }) => ({
                    validator(_, value) {
                      if (!value || getFieldValue('password') === value) {
                        return Promise.resolve();
                      }
                      return Promise.reject("Passwords don't match!");
                    },
                  }),
                ]}
              >
                <Input.Password 
                  placeholder="••••••••" 
                  size="large" 
                  style={{ 
                    padding: "16px 18px", 
                    borderRadius: 14,
                    border: "1px solid #e0e0e0",
                    background: "#f9f9f9",
                    fontSize: "1.05rem",
                    transition: "all 0.3s"
                  }}
                  onFocus={(e) => e.target.style.boxShadow = "0 0 0 3px rgba(75, 108, 183, 0.2)"}
                  onBlur={(e) => e.target.style.boxShadow = "none"}
                />
              </Form.Item>
            </div>

            <div style={{
              transform: animation ? "translateY(0)" : "translateY(20px)",
              opacity: animation ? 1 : 0,
              transition: "all 0.5s ease 0.8s"
            }}>
              <Form.Item>
                <Button 
                  type="primary" 
                  htmlType="submit" 
                  block 
                  loading={loading}
                  size="large"
                  style={{ 
                    height: 54, 
                    fontWeight: 600,
                    fontSize: "1.15rem",
                    background: "linear-gradient(to right, #4b6cb7, #182848)",
                    border: "none",
                    borderRadius: 14,
                    boxShadow: "0 8px 20px rgba(75, 108, 183, 0.3)",
                    transition: "all 0.3s ease"
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.transform = "translateY(-3px)";
                    e.target.style.boxShadow = "0 12px 25px rgba(75, 108, 183, 0.4)";
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.transform = "translateY(0)";
                    e.target.style.boxShadow = "0 8px 20px rgba(75, 108, 183, 0.3)";
                  }}
                >
                  {loading ? "Creating Account..." : "Register Now"}
                </Button>
              </Form.Item>
            </div>
          </Form>

          <div style={{ 
            textAlign: "center", 
            marginTop: 30,
            transform: animation ? "translateY(0)" : "translateY(20px)",
            opacity: animation ? 1 : 0,
            transition: "all 0.5s ease 0.9s"
          }}>
            <Text style={{ fontSize: "1.05rem", color: "#666" }}>
              Already have an account? <Link to="/login" style={{ fontWeight: 600, color: "#4b6cb7" }}>Log In</Link>
            </Text>
            <div style={{ marginTop: 30 }}>
              <Text style={{ fontSize: "0.95rem", color: "#888" }}>
                © {new Date().getFullYear()} Expense Management System. All rights reserved.
              </Text>
            </div>
          </div>
        </div>
      </div>
      
      <style jsx="true">{`
        @keyframes float {
          0% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-20px);
          }
          100% {
            transform: translateY(0px);
          }
        }
        
        @keyframes pulse {
          0% {
            transform: scale(1);
            box-shadow: 0 8px 20px rgba(75, 108, 183, 0.3);
          }
          50% {
            transform: scale(1.05);
            box-shadow: 0 12px 25px rgba(75, 108, 183, 0.4);
          }
          100% {
            transform: scale(1);
            box-shadow: 0 8px 20px rgba(75, 108, 183, 0.3);
          }
        }
        
        .ant-input:focus, .ant-input-focused {
          border-color: #4b6cb7 !important;
          box-shadow: 0 0 0 3px rgba(75, 108, 183, 0.2) !important;
        }
      `}</style>
    </div>
  );
};

export default Register;