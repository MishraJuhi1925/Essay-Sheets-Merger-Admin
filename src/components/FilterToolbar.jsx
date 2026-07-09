import React from 'react';
import { Select, Input, Space, Typography } from 'antd';
import { SearchOutlined, FilterOutlined } from '@ant-design/icons';

const { Option } = Select;
const { Search } = Input;
const { Text } = Typography;

// Mock Data
const districts = [
  { id: 'patna', name: 'Patna' },
  { id: 'gaya', name: 'Gaya' },
  { id: 'muzaffarpur', name: 'Muzaffarpur' },
];

const schoolCodesByDistrict = {
  patna: ['PTN-001', 'PTN-002', 'PTN-003'],
  gaya: ['GYA-001', 'GYA-002'],
  muzaffarpur: ['MZP-001', 'MZP-002', 'MZP-003', 'MZP-004'],
};

const FilterToolbar = ({ 
  selectedDistrict, 
  setSelectedDistrict, 
  selectedSchoolCode, 
  setSelectedSchoolCode,
  onSearch 
}) => {
  
  const handleDistrictChange = (value) => {
    setSelectedDistrict(value);
    setSelectedSchoolCode(null); // Reset school code when district changes
  };

  const availableSchoolCodes = selectedDistrict ? schoolCodesByDistrict[selectedDistrict] : [];

  return (
    <div style={{ 
      display: 'flex', 
      justifyContent: 'space-between', 
      alignItems: 'center', 
      flexWrap: 'wrap', 
      gap: '16px',
      paddingBottom: '16px',
      borderBottom: '1px solid #f0f0f0'
    }}>
      <div style={{ display: 'flex', width: '100%', gap: '8px' }}>
        <Select
          showSearch
          style={{ flex: 1, minWidth: 0 }}
          placeholder="District"
          optionFilterProp="children"
          onChange={handleDistrictChange}
          value={selectedDistrict}
          allowClear
        >
          {districts.map(d => (
            <Option key={d.id} value={d.id}>{d.name}</Option>
          ))}
        </Select>

        <Select
          showSearch
          style={{ flex: 1, minWidth: 0 }}
          placeholder="School Code"
          optionFilterProp="children"
          onChange={setSelectedSchoolCode}
          value={selectedSchoolCode}
          disabled={!selectedDistrict}
          allowClear
        >
          {availableSchoolCodes?.map(code => (
            <Option key={code} value={code}>{code}</Option>
          ))}
        </Select>
      </div>

      <div style={{ flex: '1 1 100%', display: 'flex', justifyContent: 'flex-start', marginTop: '8px' }}>
        <Search
          placeholder="Search by name or code..."
          allowClear
          enterButton={<SearchOutlined />}
          onSearch={onSearch}
          style={{ width: '100%', maxWidth: 350 }}
        />
      </div>
    </div>
  );
};

export default FilterToolbar;
