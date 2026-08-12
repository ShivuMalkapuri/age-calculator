import React from 'react';
import { DatePicker, Button, Form, Alert, Space, Card } from 'antd';
import { CalculatorOutlined, ReloadOutlined } from '@ant-design/icons';
import dayjs from 'dayjs';

export function DateInputForm({
  selectedDate,
  onDateChange,
  onCalculate,
  onReset,
  errorMessage,
  hasCalculated,
}) {
  const [form] = Form.useForm();

  // Restrict future dates: disabledDate disables any date after today
  const disabledDate = (current) => {
    return current && current > dayjs().endOf('day');
  };

  const handleSubmit = () => {
    onCalculate(selectedDate);
  };

  return (
    <Card
      bordered={false}
      className="glass-card"
      style={{ marginBottom: 24 }}
      bodyStyle={{ padding: 24 }}
    >
      <Form
        form={form}
        layout="vertical"
        onFinish={handleSubmit}
        requiredMark={false}
      >
        <Form.Item
          label={<span style={{ fontWeight: 600, fontSize: 15 }}>Select Your Date of Birth</span>}
          validateStatus={errorMessage ? 'error' : ''}
          help={errorMessage ? errorMessage : 'Future dates are disabled'}
          style={{ marginBottom: 20 }}
        >
          <DatePicker
            value={selectedDate}
            onChange={onDateChange}
            disabledDate={disabledDate}
            format="YYYY-MM-DD"
            placeholder="Select birthdate (YYYY-MM-DD)"
            size="large"
            style={{ width: '100%', borderRadius: 8 }}
            allowClear
            aria-label="Birthdate Picker"
          />
        </Form.Item>

        {errorMessage && (
          <Alert
            message="Invalid Input"
            description={errorMessage}
            type="error"
            showIcon
            closable
            style={{ marginBottom: 20, borderRadius: 8 }}
          />
        )}

        <Form.Item style={{ marginBottom: 0 }}>
          <Space style={{ width: '100%', justifyContent: 'center' }} size="middle" wrap>
            <Button
              type="primary"
              size="large"
              icon={<CalculatorOutlined />}
              onClick={handleSubmit}
              style={{
                minWidth: 180,
                height: 46,
                borderRadius: 10,
                fontSize: 16,
                fontWeight: 600,
                background: 'linear-gradient(135deg, #1677ff 0%, #0958d9 100%)',
                boxShadow: '0 4px 14px rgba(22, 119, 255, 0.4)',
              }}
            >
              Calculate Age
            </Button>
            {hasCalculated && (
              <Button
                size="large"
                icon={<ReloadOutlined />}
                onClick={onReset}
                style={{
                  height: 46,
                  borderRadius: 10,
                  fontSize: 15,
                }}
              >
                Reset
              </Button>
            )}
          </Space>
        </Form.Item>
      </Form>
    </Card>
  );
}
