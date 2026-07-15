import React from 'react';
import { Input, Button } from 'antd';
import { SearchOutlined } from '@ant-design/icons';

const FilterToolbar = ({ selectedBarcode, setSelectedBarcode }) => {
  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
      paddingBottom: '16px',
      borderBottom: '1px solid #f0f0f0'
    }}>
      <Input
        placeholder="Search by File No or Meta Detail..."
        value={selectedBarcode || ''}
        onChange={(e) => setSelectedBarcode(e.target.value)}
        allowClear
        style={{ maxWidth: '100%' }}
        size="large"
      />
    </div>
  );
};

export default FilterToolbar;
