import React from 'react';
import { Card, Row, Col, Statistic, Typography, Tag, Tooltip } from 'antd';
import {
  ClockCircleOutlined,
  CalendarOutlined,
  HeartOutlined,
  StarOutlined,
  InfoCircleOutlined,
} from '@ant-design/icons';

const { Title } = Typography;

export function DetailedBreakdown({ cumulativeStats, zodiac }) {
  if (!cumulativeStats) return null;

  const { totalDays, totalMonths, totalWeeks, remainingDaysInWeek, totalHours, dayOfWeek } =
    cumulativeStats;

  return (
    <Card
      bordered={false}
      className="glass-card"
      style={{ marginBottom: 24 }}
      bodyStyle={{ padding: 24 }}
    >
      <div style={{ marginBottom: 16, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <Title level={4} style={{ margin: 0 }}>
          Lifetime Summary & Fun Stats
        </Title>

        {zodiac && (
          <Tooltip title={`Zodiac Element: ${zodiac.element}`}>
            <Tag color={zodiac.color} style={{ fontSize: 13, padding: '4px 10px', borderRadius: 12 }}>
              {zodiac.symbol} {zodiac.name} ({zodiac.element})
            </Tag>
          </Tooltip>
        )}
      </div>

      <Row gutter={[16, 16]}>
        <Col xs={12} sm={8}>
          <div className="mini-stat-card">
            <Statistic
              title="Total Months"
              value={totalMonths.toLocaleString()}
              prefix={<CalendarOutlined style={{ color: '#722ed1', marginRight: 6 }} />}
              valueStyle={{ fontSize: 20, fontWeight: 700 }}
            />
          </div>
        </Col>

        <Col xs={12} sm={8}>
          <div className="mini-stat-card">
            <Statistic
              title="Total Weeks"
              value={`${totalWeeks.toLocaleString()} wks + ${remainingDaysInWeek}d`}
              prefix={<HeartOutlined style={{ color: '#eb2f96', marginRight: 6 }} />}
              valueStyle={{ fontSize: 18, fontWeight: 700 }}
            />
          </div>
        </Col>

        <Col xs={12} sm={8}>
          <div className="mini-stat-card">
            <Statistic
              title="Total Days Alive"
              value={totalDays.toLocaleString()}
              prefix={<StarOutlined style={{ color: '#faad14', marginRight: 6 }} />}
              valueStyle={{ fontSize: 20, fontWeight: 700 }}
            />
          </div>
        </Col>

        <Col xs={12} sm={12}>
          <div className="mini-stat-card">
            <Statistic
              title="Total Hours Passed"
              value={totalHours.toLocaleString()}
              prefix={<ClockCircleOutlined style={{ color: '#1677ff', marginRight: 6 }} />}
              valueStyle={{ fontSize: 20, fontWeight: 700 }}
            />
          </div>
        </Col>

        <Col xs={24} sm={12}>
          <div className="mini-stat-card" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div>
              <div style={{ color: '#8c8c8c', fontSize: 12, marginBottom: 4 }}>Day You Were Born</div>
              <div style={{ fontSize: 20, fontWeight: 700, color: '#2f54eb' }}>{dayOfWeek}</div>
            </div>
            <InfoCircleOutlined style={{ fontSize: 24, color: '#adc6ff' }} />
          </div>
        </Col>
      </Row>
    </Card>
  );
}
