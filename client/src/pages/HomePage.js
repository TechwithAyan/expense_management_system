import React, { useState, useEffect } from "react";
import {
  Modal,
  Form,
  Input,
  Select,
  message,
  Table,
  Spin,
  Button,
  DatePicker,
} from "antd";
import axios from "axios";
import moment from "moment";
import {
  UnorderedListOutlined,
  AreaChartOutlined,
  EditOutlined,
  DeleteOutlined,
} from "@ant-design/icons";
import { useNavigate } from "react-router-dom";
import Analytics from "../components/Analytics";

const { RangePicker } = DatePicker;

const HomePage = () => {
  const [showModal, setShowModal] = useState(false);
  const [loading, setLoading] = useState(false);
  const [allTransactions, setAllTransactions] = useState([]);
  const [frequency, setFrequency] = useState("7");
  const [selectedDate, setSelectedDate] = useState([]);
  const [type, setType] = useState("all");
  const [viewData, setViewData] = useState("table");
  const [form] = Form.useForm();
  const navigate = useNavigate();
  const [edittable, setEditTable] = useState(null);

  const handleLogout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    navigate("/login");
    message.error("Session expired. Please login again.");
  };

  const getAllTransactions = async () => {
    try {
      const user = JSON.parse(localStorage.getItem("user"));
      const token = localStorage.getItem("token");

      if (!user?._id || !token) {
        handleLogout();
        return;
      }

      setLoading(true);

      const params = {
        userid: user._id,
        frequency,
        ...(type !== "all" && { type: type.toLowerCase() }),
      };

      if (frequency === "custom" && selectedDate.length === 2) {
        params.startDate = selectedDate[0].startOf("day").toISOString();
        params.endDate = selectedDate[1].endOf("day").toISOString();
      }

      const response = await axios.get('/api/v1/transactions/all', {
        params,
        headers: {
          Authorization: `Bearer ${token}`,
        },
        timeout: 10000,
      });

      if (response.data.success) {
        setAllTransactions(response.data.data || []);
      }
    } catch (error) {
      console.error("API Error:", error);
      if (error.response?.status === 401) {
        handleLogout();
      } else if (error.code === "ECONNABORTED") {
        message.error("Request timeout. Please check your connection.");
      } else {
        message.error(error.response?.data?.message || "Failed to fetch transactions.");
      }
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (values) => {
    try {
      const user = JSON.parse(localStorage.getItem("user"));
      const token = localStorage.getItem("token");

      if (!user?._id || !token) {
        message.error("Authentication required");
        return;
      }

      setLoading(true);

      const transactionData = {
        ...values,
        amount: parseFloat(values.amount),
        date: new Date(values.date).toISOString(),
        type: values.type.toLowerCase(),
        category: values.category.toLowerCase(),
      };

      const url = edittable
        ? '/api/v1/transactions/edit-transaction'
        : '/api/v1/transactions/add';

      const requestBody = edittable
        ? { ...transactionData, transactionId: edittable._id }
        : transactionData;

      await axios.post(url, requestBody, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      });

      message.success(`Transaction ${edittable ? "Updated" : "Added"} Successfully`);
      form.resetFields();
      setShowModal(false);
      setEditTable(null);
      await getAllTransactions();
    } catch (error) {
      console.error("Submission Error:", error);
      message.error(error.response?.data?.message || "Failed to submit transaction.");
    } finally {
      setLoading(false);
    }
  };

  const columns = [
    {
      title: "Date",
      dataIndex: "date",
      render: (text) => <span>{moment(text).format("YYYY-MM-DD")}</span>,
      sorter: (a, b) => new Date(a.date) - new Date(b.date),
    },
    {
      title: "Amount",
      dataIndex: "amount",
      render: (amount) => `₹${parseFloat(amount).toFixed(2)}`,
      sorter: (a, b) => a.amount - b.amount,
    },
    {
      title: "Type",
      dataIndex: "type",
      filters: [
        { text: "Income", value: "income" },
        { text: "Expense", value: "expense" },
      ],
      onFilter: (value, record) => record.type === value,
    },
    {
      title: "Category",
      dataIndex: "category",
      render: (text) => text || "-",
    },
    {
      title: "Reference",
      dataIndex: "reference",
      render: (text) => text || "-",
    },
    {
      title: "Actions",
      render: (text, record) => (
        <div style={{ display: "flex", gap: "10px" }}>
          <EditOutlined
            onClick={() => {
              setEditTable(record);
              setShowModal(true);
              setTimeout(() => {
                form.setFieldsValue({
                  ...record,
                  date: moment(record.date),
                });
              }, 100);
            }}
          />
          <DeleteOutlined onClick={() => handleDelete(record)} />
        </div>
      ),
    },
  ];

  const handleDelete = async (record) => {
    try {
      const token = localStorage.getItem("token");

      setLoading(true);

      await axios.post(
        '/api/v1/transactions/delete-transaction',
        {
          transactionId: record._id,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      message.success("Transaction Deleted Successfully");
      await getAllTransactions();
    } catch (error) {
      console.error("Delete Error:", error);
      message.error(error.response?.data?.message || "Failed to delete transaction.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getAllTransactions();
  }, [frequency, selectedDate, type]);

  return (
    <div className="container">
      <div className="filters" style={{ display: "flex", gap: "20px", flexWrap: "wrap" }}>
        <div>
          <h6>Select Time Range</h6>
          <Select
            value={frequency}
            onChange={setFrequency}
            style={{ width: 200 }}
            options={[
              { value: "7", label: "Last 1 Week" },
              { value: "30", label: "Last 1 Month" },
              { value: "365", label: "Last 1 Year" },
              { value: "custom", label: "Custom" },
            ]}
          />
          {frequency === "custom" && (
            <RangePicker
              value={selectedDate}
              onChange={(values) => setSelectedDate(values || [])}
              style={{ width: "100%", marginTop: "8px" }}
            />
          )}
        </div>

        <div>
          <h6>Select Type</h6>
          <Select
            value={type}
            onChange={setType}
            style={{ width: 200 }}
            options={[
              { value: "all", label: "All" },
              { value: "income", label: "Income" },
              { value: "expense", label: "Expense" },
            ]}
          />
        </div>

        <div className="view-switch" style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <Button
            type={viewData === "table" ? "primary" : "default"}
            icon={<UnorderedListOutlined />}
            onClick={() => setViewData("table")}
          />
          <Button
            type={viewData === "analytics" ? "primary" : "default"}
            icon={<AreaChartOutlined />}
            onClick={() => setViewData("analytics")}
          />
        </div>

        <div>
          <Button
            type="primary"
            onClick={() => {
              setShowModal(true);
              setEditTable(null);
              form.resetFields();
            }}
          >
            Add New
          </Button>
        </div>
      </div>

      <div className="content mt-4">
        {loading ? (
          <div className="text-center">
            <Spin size="large" />
          </div>
        ) : viewData === "table" ? (
          <Table
            columns={columns}
            dataSource={allTransactions}
            rowKey={(record) => record._id}
            pagination={{ pageSize: 8 }}
          />
        ) : (
          <Analytics allTransactions={allTransactions} />
        )}
      </div>

      <Modal
        title={edittable ? "Edit Transaction" : "Add Transaction"}
        open={showModal}
        onCancel={() => {
          setShowModal(false);
          setEditTable(null);
          form.resetFields();
        }}
        footer={null}
        destroyOnClose
      >
        <Form layout="vertical" onFinish={handleSubmit} form={form}>
          <Form.Item label="Amount" name="amount" rules={[{ required: true, message: "Please enter amount" }]}>
            <Input type="number" />
          </Form.Item>

          <Form.Item label="Type" name="type" rules={[{ required: true, message: "Please select type" }]}>
            <Select
              options={[
                { value: "income", label: "Income" },
                { value: "expense", label: "Expense" },
              ]}
            />
          </Form.Item>

          <Form.Item label="Category" name="category" rules={[{ required: true, message: "Please enter category" }]}>
            <Input />
          </Form.Item>

          <Form.Item label="Date" name="date" rules={[{ required: true, message: "Please select date" }]}>
            <DatePicker style={{ width: "100%" }} />
          </Form.Item>

          <Form.Item label="Reference" name="reference">
            <Input />
          </Form.Item>

          <div className="d-flex justify-content-end">
            <Button type="primary" htmlType="submit">
              {edittable ? "Update" : "Add"}
            </Button>
          </div>
        </Form>
      </Modal>
    </div>
  );
};

export default HomePage;