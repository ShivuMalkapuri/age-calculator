import React from 'react';
import { Card, Statistic, Progress, Typography } from 'antd';
import { GiftOutlined, SmileOutlined } from '@ant-design/icons';

const { Text } = Typography;

export function BirthdayCountdown({ nextBday }) {
  if (!nextBday) return null;

  const { nextBdayDate, daysRemaining, monthsRemaining, extraDays, dayOfWeek, isToday } = nextBday;

  if (isToday) {
    return (
      <Card
        bordered={false}
        className="glass-card"
        style={{
          marginBottom: 24,
          background: 'linear-gradient(135deg, rgba(250,140,22,0.15) 0%, rgba(245,34,45,0.15) 100%)',
          border: '1px solid rgba(250,140,22,0.4)',
          textAlign: 'center',
        }}
        bodyStyle={{ padding: 24 }}
      >
        <SmileOutlined style={{ fontSize: 48, color: '#fa8c16', marginBottom: 12 }} />
        <h2 style={{ margin: 0, color: '#fa8c16', fontWeight: 800 }}>🎉 Happy Birthday! 🎉</h2>
        <Text style={{ fontSize: 16 }}>Wishing you a wonderful year ahead filled with joy and success!</Text>
      </Card>
    );
  }

  // Calculate percentage of year completed until next birthday (365 - daysRemaining) / 365
  const progressPercent = Math.round(((365 - daysRemaining) / 365) * 100);

  return (
    <Card
      bordered={false}
      className="glass-card"
      style={{ marginBottom: 24 }}
      bodyStyle={{ padding: 24 }}
    >
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <GiftOutlined style={{ fontSize: 22, color: '#eb2f96' }} />
          <span style={{ fontWeight: 700, fontSize: 16 }}>Next Birthday Countdown</span>
        </div>
        <Text type="secondary" style={{ fontSize: 13 }}>
          {nextBdayDate} ({dayOfWeek})
        </Text>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-around', flexWrap: 'wrap', gap: 16 }}>
        <div style={{ textAlign: 'center' }}>
          <Statistic
            value={daysRemaining}
            suffix="days left"
            valueStyle={{ fontSize: 32, fontWeight: 800, color: '#eb2f96' }}
          />
          <Text type="secondary" style={{ fontSize: 13 }}>
            ({monthsRemaining} months & {extraDays} days)
          </Text>
        </div>

        <div style={{ width: 140, textAlign: 'center' }}>
          <Progress
            type="circle"
            percent={progressPercent}
            size={80}
            strokeColor={{
              '0%': '#108ee9',
              '100%': '#eb2f96',
            }}
            format={() => `${daysRemaining}d`}
          />
          <div style={{ fontSize: 11, color: '#8c8c8c', marginTop: 4 }}>Year Progress</div>
        </div>
      </div>
    </Card>
  );
}
