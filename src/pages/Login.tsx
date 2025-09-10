import { Form, Input, Button, Typography, Card } from "antd";

const { Title, Text } = Typography;

export default function Login() {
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
          Login account
        </Title>

        <Form layout="vertical">
          <Form.Item label="Your email" name="email">
            <Input placeholder="name@company.com" />
          </Form.Item>

          <Form.Item label="Password" name="password">
            <Input.Password placeholder="••••••••" />
          </Form.Item>

          <Form.Item>
            <Button type="primary" block style={{ borderRadius: 6 }}>
              Login an account
            </Button>
          </Form.Item>
        </Form>

        <Text style={{ display: "block", textAlign: "center" }}>
          Already have an account?{" "}
          <a href="/register" style={{ fontWeight: 500 }}>
            Register here
          </a>
        </Text>
      </Card>
    </div>
  );
}
