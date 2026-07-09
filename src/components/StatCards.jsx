import React from 'react';
import { Row, Col, Card, Typography } from 'antd';
import { FileTextOutlined, FilePdfOutlined, CalendarOutlined } from '@ant-design/icons';

const { Text, Title } = Typography;

const StatCards = () => {
  return (
    <Row gutter={[24, 24]}>
      {/* Total Sheet Card */}
      <Col xs={24} sm={8}>
        <Card 
          bordered={false} 
          hoverable 
          style={{ 
            borderRadius: '12px',
            borderTop: '4px solid #1677ff',
            boxShadow: '0 4px 20px rgba(0,0,0,0.05)',
            background: '#fff'
          }}
          bodyStyle={{ padding: '24px' }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <Text type="secondary" style={{ fontSize: '15px', fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.5px' }}>Total Sheet</Text>
              <Title level={2} style={{ margin: '8px 0 0 0', color: '#1f1f1f', fontWeight: 700, fontSize: '32px' }}>
                38
              </Title>
            </div>
            <div style={{ padding: '12px', background: 'rgba(22, 119, 255, 0.1)', borderRadius: '50%' }}>
              <FileTextOutlined style={{ fontSize: '24px', color: '#1677ff' }} />
            </div>
          </div>
        </Card>
      </Col>

      {/* Total PDF Card */}
      <Col xs={24} sm={8}>
        <Card 
          bordered={false} 
          hoverable 
          style={{ 
            borderRadius: '12px',
            borderTop: '4px solid #f5222d',
            boxShadow: '0 4px 20px rgba(0,0,0,0.05)',
            background: '#fff'
          }}
          bodyStyle={{ padding: '24px' }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <Text type="secondary" style={{ fontSize: '15px', fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.5px' }}>Total PDF</Text>
              <Title level={2} style={{ margin: '8px 0 0 0', color: '#1f1f1f', fontWeight: 700, fontSize: '32px' }}>
                1,425
              </Title>
            </div>
            <div style={{ padding: '12px', background: 'rgba(245, 34, 45, 0.1)', borderRadius: '50%' }}>
              <FilePdfOutlined style={{ fontSize: '24px', color: '#f5222d' }} />
            </div>
          </div>
        </Card>
      </Col>

      {/* Today Generated Card */}
      <Col xs={24} sm={8}>
        <Card 
          bordered={false} 
          hoverable 
          style={{ 
            borderRadius: '12px',
            borderTop: '4px solid #52c41a',
            boxShadow: '0 4px 20px rgba(0,0,0,0.05)',
            background: '#fff'
          }}
          bodyStyle={{ padding: '24px' }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <Text type="secondary" style={{ fontSize: '15px', fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.5px' }}>Today Generated</Text>
              <Title level={2} style={{ margin: '8px 0 0 0', color: '#1f1f1f', fontWeight: 700, fontSize: '32px' }}>
                8,543
              </Title>
            </div>
            <div style={{ padding: '12px', background: 'rgba(82, 196, 26, 0.1)', borderRadius: '50%' }}>
              <CalendarOutlined style={{ fontSize: '24px', color: '#52c41a' }} />
            </div>
          </div>
        </Card>
      </Col>
    </Row>
  );
};

export default StatCards;
