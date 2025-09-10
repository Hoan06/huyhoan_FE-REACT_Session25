import { Form, Input, Button, Typography, Card, message } from "antd";
import { useNavigate } from "react-router-dom";

const { Title, Text } = Typography;

export default function Register() {
  const navigate = useNavigate();

  const onFinish = (values: unknown) => {
    console.log("Register success:", values);
    message.success("Đăng ký thành công! Chuyển sang trang đăng nhập...");
    setTimeout(() => navigate("/login"), 1000);
  };

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "100vh",
        background: "#f9f9f9",
      }}
    >
      <Card
        style={{ width: 400, borderRadius: 10, boxShadow: "0 2px 8px #f0f1f2" }}
      >
        <Title level={3} style={{ textAlign: "center", marginBottom: 20 }}>
          Register account
        </Title>

        <Form layout="vertical" onFinish={onFinish}>
          <Form.Item
            label="Your email"
            name="email"
            rules={[{ required: true, message: "Vui lòng nhập email!" }]}
          >
            <Input placeholder="name@company.com" />
          </Form.Item>

          <Form.Item
            label="Password"
            name="password"
            rules={[{ required: true, message: "Vui lòng nhập mật khẩu!" }]}
          >
            <Input.Password placeholder="••••••••" />
          </Form.Item>

          <Form.Item
            label="Confirm password"
            name="confirmPassword"
            dependencies={["password"]}
            rules={[
              { required: true, message: "Vui lòng xác nhận mật khẩu!" },
              ({ getFieldValue }) => ({
                validator(_, value) {
                  if (!value || getFieldValue("password") === value) {
                    return Promise.resolve();
                  }
                  return Promise.reject(
                    new Error("Mật khẩu xác nhận không khớp!")
                  );
                },
              }),
            ]}
          >
            <Input.Password placeholder="••••••••" />
          </Form.Item>

          <Form.Item>
            <Button
              type="primary"
              htmlType="submit"
              block
              style={{ borderRadius: 6 }}
            >
              Register an account
            </Button>
          </Form.Item>
        </Form>

        <Text style={{ display: "block", textAlign: "center" }}>
          Already have an account?{" "}
          <a href="/login" style={{ fontWeight: 500 }}>
            Login here
          </a>
        </Text>
      </Card>
    </div>
  );
}
