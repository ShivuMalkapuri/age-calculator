import React, { useState } from 'react';
import { ConfigProvider, theme, Layout, Row, Col, Space, Typography } from 'antd';
import { GithubOutlined, HeartFilled } from '@ant-design/icons';
import { useAgeCalculator } from './hooks/useAgeCalculator';
import { Header } from './components/Header';
import { DateInputForm } from './components/DateInputForm';
import { ResultCard } from './components/ResultCard';
import { DetailedBreakdown } from './components/DetailedBreakdown';
import { BirthdayCountdown } from './components/BirthdayCountdown';
import './styles/custom.css';

const { Content, Footer } = Layout;
const { Text } = Typography;

export default function App() {
  const [isDarkMode, setIsDarkMode] = useState(false);

  const {
    selectedDate,
    calculatedData,
    errorMessage,
    handleDateChange,
    calculate,
    handleReset,
  } = useAgeCalculator();

  const toggleTheme = () => {
    setIsDarkMode((prev) => !prev);
  };

  return (
    <ConfigProvider
      theme={{
        algorithm: isDarkMode ? theme.darkAlgorithm : theme.defaultAlgorithm,
        token: {
          colorPrimary: '#1677ff',
          borderRadius: 10,
          fontFamily: `-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif`,
        },
      }}
    >
      <div className={isDarkMode ? 'dark-mode' : 'light-mode'}>
        <Layout style={{ background: 'transparent', minHeight: '100vh' }}>
          <Content style={{ padding: '32px 16px', maxWidth: 840, margin: '0 auto', width: '100%' }}>
            <Header isDarkMode={isDarkMode} onToggleTheme={toggleTheme} />

            <Row justify="center">
              <Col xs={24} sm={22} md={20} lg={24}>
                <DateInputForm
                  selectedDate={selectedDate}
                  onDateChange={handleDateChange}
                  onCalculate={calculate}
                  onReset={handleReset}
                  errorMessage={errorMessage}
                  hasCalculated={!!calculatedData}
                />

                {calculatedData && (
                  <div className="animate-fade-in">
                    <ResultCard
                      exactAge={calculatedData.exactAge}
                      birthDateFormatted={calculatedData.birthDateFormatted}
                    />

                    <BirthdayCountdown nextBday={calculatedData.nextBday} />

                    <DetailedBreakdown
                      cumulativeStats={calculatedData.cumulativeStats}
                      zodiac={calculatedData.zodiac}
                    />
                  </div>
                )}
              </Col>
            </Row>
          </Content>

          <Footer style={{ textAlign: 'center', background: 'transparent', paddingBottom: 24 }}>
            <Space size="small">
              <Text type="secondary">Built with React & Ant Design</Text>
              <Text type="secondary">•</Text>
              <a
                href="https://github.com/shivanandmalkapuri/age-calculator"
                target="_blank"
                rel="noopener noreferrer"
                className="footer-link"
              >
                <GithubOutlined style={{ marginRight: 4 }} />
                GitHub Repository
              </a>
            </Space>
          </Footer>
        </Layout>
      </div>
    </ConfigProvider>
  );
}
