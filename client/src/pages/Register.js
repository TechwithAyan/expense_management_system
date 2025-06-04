import React, { useState, useEffect } from "react";
import { Form, Input, Button, Alert, message } from "antd";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import Spinner from "../components/Spinner";

const Register = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [form] = Form.useForm();

  // Enhanced submit handler
  const submitHandler = async (values) => {
    try {
      setLoading(true);
      setError(null);
      
      const response = await axios.post("http://localhost:8080/api/v1/users/register", 
        {
          name: values.name,
          email: values.email,
          password: values.password
        },
        {
          headers: { "Content-Type": "application/json" },
          timeout: 10000
        }
      );

      if (response.data.success) {
        message.success("Account created! Redirecting to login...");
        setTimeout(() => navigate("/login"), 1500);
      }
    } catch (err) {
      const errorDetails = {
        config: err.config,
        response: err.response?.data,
        message: err.message
      };
      console.error("Registration Error:", errorDetails);
      
      setError(
        err.response?.data?.message || 
        err.message || 
        "Registration failed. Please try later."
      );
    } finally {
      setLoading(false);
    }
  };

  // Redirect if already logged in
  useEffect(() => {
    if (localStorage.getItem("user")) {
      navigate("/");
    }
  }, [navigate]);

  return (
    <div style={{ maxWidth: 400, margin: "2rem auto", padding: 20 }}>
      <h1 style={{ textAlign: "center", marginBottom: 24 }}>Create Account</h1>
      
      {error && (
        <Alert
          type="error"
          message="Registration Failed"
          description={error}
          showIcon
          closable
          style={{ marginBottom: 24 }}
        />
      )}

      <Form form={form} layout="vertical" onFinish={submitHandler}>
        {/* Name Field */}
        <Form.Item
          name="name"
          label="Full Name"
          rules={[
            { required: true, whitespace: true, message: "Please enter your name" },
            { min: 3, message: "Minimum 3 characters" }
          ]}
        >
          <Input placeholder="John Doe" />
        </Form.Item>

        {/* Email Field */}
        <Form.Item
          name="email"
          label="Email"
          rules={[
            { required: true, message: "Please enter your email" },
            { type: "email", message: "Invalid email format" }
          ]}
        >
          <Input placeholder="your@email.com" />
        </Form.Item>

        {/* Password Field */}
        <Form.Item
          name="password"
          label="Password"
          rules={[
            { required: true, message: "Please enter a password" },
            { min: 8, message: "Minimum 8 characters" }
          ]}
          hasFeedback
        >
          <Input.Password placeholder="••••••••" />
        </Form.Item>

        {/* Confirm Password Field */}
        <Form.Item
          name="confirm"
          label="Confirm Password"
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
          <Input.Password placeholder="••••••••" />
        </Form.Item>

        {/* Submit Button */}
        <Form.Item>
          <Button 
            type="primary" 
            htmlType="submit" 
            block 
            loading={loading}
            size="large"
          >
            {loading ? "Creating Account..." : "Register"}
          </Button>
        </Form.Item>
      </Form>

      <div style={{ textAlign: "center", marginTop: 16 }}>
        Already have an account? <Link to="/login">Log In</Link>
      </div>
    </div>
  );
};

export default Register;