import React from 'react';
import { Card, Form, Input, Button, Typography, Layout, message } from 'antd';
import { UserOutlined, LockOutlined, LoginOutlined } from '@ant-design/icons';

const { Title } = Typography;

const LoginPage = ({ onLogin }) => {
  const onFinish = (values) => {
    // Static credentials for now
    if (values.username === 'admin' && values.password === 'admin123') {
      message.success('Login successful!');
      onLogin();
    } else {
      message.error('Invalid username or password.');
    }
  };

  return (
    <Layout style={{ minHeight: '100vh', display: 'flex', justifyContent: 'center', alignItems: 'center', background: '#f5f7fa' }}>
      <Card 
        style={{ width: 400, boxShadow: '0 8px 24px rgba(0,0,0,0.1)', borderRadius: '12px' }}
        bordered={false}
      >
        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
          <Title level={3} style={{ color: '#1677ff', marginBottom: '8px' }}>Welcome Back</Title>
          <Typography.Text type="secondary">Please sign in to access the dashboard</Typography.Text>
        </div>

        <Form
          name="login_form"
          initialValues={{ remember: true }}
          onFinish={onFinish}
          size="large"
          layout="vertical"
        >
          <Form.Item
            name="username"
            rules={[{ required: true, message: 'Please input your Username!' }]}
          >
            <Input prefix={<UserOutlined style={{ color: '#bfbfbf' }} />} placeholder="Username" />
          </Form.Item>

          <Form.Item
            name="password"
            rules={[{ required: true, message: 'Please input your Password!' }]}
          >
            <Input.Password prefix={<LockOutlined style={{ color: '#bfbfbf' }} />} placeholder="Password" />
          </Form.Item>

          <Form.Item style={{ marginTop: '32px', marginBottom: 0 }}>
            <Button type="primary" htmlType="submit" icon={<LoginOutlined />} block>
              Log in
            </Button>
          </Form.Item>
        </Form>
      </Card>
    </Layout>
  );
};

export default LoginPage;
