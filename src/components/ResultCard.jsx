import React from 'react';
import { Card, Row, Col, Statistic, Tag, Typography } from 'antd';
import { CrownOutlined } from '@ant-design/icons';

const { Text } = Typography;

export function ResultCard({ exactAge, birthDateFormatted }) {
  if (!exactAge) return null;

  const { years, months, days } = exactAge;

  return (
    <Card
      bordered={false}
      className="glass-card result-card-highlight"
      style={{
        marginBottom: 24,
        background: 'linear-gradient(135deg, rgba(22,119,255,0.06) 0%, rgba(114,46,209,0.06) 100%)',
        border: '1px solid rgba(22,119,255,0.2)',
      }}
      bodyStyle={{ padding: '28px 24px' }}
    >
      <div style={{ textAlign: 'center', marginBottom: 20 }}>
        <Text type="secondary" style={{ fontSize: 14, textTransform: 'uppercase', letterSpacing: 1, fontWeight: 600 }}>
          Your Exact Age
        </Text>
        <div style={{ marginTop: 4 }}>
          <Tag color="purple" icon={<CrownOutlined />}>
            Born on {birthDateFormatted}
          </Tag>
        </div>
      </div>

      <Row gutter={[16, 16]} justify="center" align="middle">
        <Col xs={24} sm={8}>
          <div className="stat-box">
            <Statistic
              title={<span className="stat-title">Years</span>}
              value={years}
              valueStyle={{ color: '#1677ff', fontSize: 42, fontWeight: 800 }}
              suffix={<span style={{ fontSize: 16, color: '#8c8c8c', fontWeight: 500 }}>yrs</span>}
            />
          </div>
        </Col>

        <Col xs={24} sm={8}>
          <div className="stat-box">
            <Statistic
              title={<span className="stat-title">Months</span>}
              value={months}
              valueStyle={{ color: '#722ed1', fontSize: 42, fontWeight: 800 }}
              suffix={<span style={{ fontSize: 16, color: '#8c8c8c', fontWeight: 500 }}>mos</span>}
            />
          </div>
        </Col>

        <Col xs={24} sm={8}>
          <div className="stat-box">
            <Statistic
              title={<span className="stat-title">Days</span>}
              value={days}
              valueStyle={{ color: '#13c2c2', fontSize: 42, fontWeight: 800 }}
              suffix={<span style={{ fontSize: 16, color: '#8c8c8c', fontWeight: 500 }}>days</span>}
            />
          </div>
        </Col>
      </Row>
    </Card>
  );
}
