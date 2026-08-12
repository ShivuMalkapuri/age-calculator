import React from 'react';
import { Typography, Space, Switch, Tag } from 'antd';
import { CalendarOutlined, SunOutlined, MoonOutlined, RocketOutlined } from '@ant-design/icons';

const { Title, Text } = Typography;

export function Header({ isDarkMode, onToggleTheme }) {
  return (
    <div style={{ textAlign: 'center', marginBottom: 24, position: 'relative' }}>
      <div style={{ position: 'absolute', right: 0, top: 0 }}>
        <Space size={8}>
          <SunOutlined style={{ color: isDarkMode ? '#8c8c8c' : '#faad14', fontSize: 16 }} />
          <Switch
            checked={isDarkMode}
            onChange={onToggleTheme}
            aria-label="Toggle Dark Mode"
            size="small"
          />
          <MoonOutlined style={{ color: isDarkMode ? '#177ddc' : '#8c8c8c', fontSize: 16 }} />
        </Space>
      </div>

      <div style={{ display: 'inline-flex', alignItems: 'center', gap: 12, justifyContent: 'center' }}>
        <div
          style={{
            width: 48,
            height: 48,
            borderRadius: 12,
            background: 'linear-gradient(135deg, #1677ff 0%, #722ed1 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 4px 12px rgba(22, 119, 255, 0.3)',
          }}
        >
          <CalendarOutlined style={{ fontSize: 26, color: '#ffffff' }} />
        </div>
        <Title level={2} style={{ margin: 0, fontWeight: 700, letterSpacing: '-0.5px' }}>
          Age Calculator
        </Title>
      </div>
      <div style={{ marginTop: 6 }}>
        <Text type="secondary" style={{ fontSize: 15 }}>
          Calculate your exact age in Years, Months, Days & more with precision.
        </Text>
      </div>
      <div style={{ marginTop: 8 }}>
        <Tag color="blue" icon={<RocketOutlined />}>Live Analytics</Tag>
      </div>
    </div>
  );
}
