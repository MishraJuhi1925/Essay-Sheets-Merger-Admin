import React from 'react';
import { Select, Space, Typography, Button } from 'antd';
import { SearchOutlined, FilterOutlined } from '@ant-design/icons';
import { allData } from '../utils/mockData';

const { Option } = Select;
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
  draftDistrict,
  setDraftDistrict,
  draftSchoolCode,
  setDraftSchoolCode,
  selectedBarcode,
  setSelectedBarcode,
  onSearchClick
}) => {

  const handleDistrictChange = (value) => {
    setDraftDistrict(value);
    setDraftSchoolCode(null);
  };

  const availableSchoolCodes = draftDistrict ? schoolCodesByDistrict[draftDistrict] : [];

  const filteredBarcodes = allData.filter(item => {
    const matchDistrict = draftDistrict ? item.district.toLowerCase() === draftDistrict.toLowerCase() : true;
    const matchCode = draftSchoolCode ? item.code === draftSchoolCode : true;
    return matchDistrict && matchCode;
  });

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
          value={draftDistrict}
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
          onChange={setDraftSchoolCode}
          value={draftSchoolCode}
          disabled={!draftDistrict}
          allowClear
        >
          {availableSchoolCodes?.map(code => (
            <Option key={code} value={code}>{code}</Option>
          ))}
        </Select>

        <Button
          type="primary"
          icon={<SearchOutlined />}
          onClick={onSearchClick}
          disabled={!draftDistrict || !draftSchoolCode}
        >
          Search
        </Button>
      </div>

      <div style={{ flex: '1 1 100%', display: 'flex', justifyContent: 'flex-start', marginTop: '8px' }}>
        <Select
          showSearch
          style={{ width: '100%', maxWidth: 350 }}
          placeholder="Search by Barcode..."
          optionFilterProp="children"
          onChange={setSelectedBarcode}
          value={selectedBarcode}
          allowClear
          disabled={!draftDistrict || !draftSchoolCode}
        >
          {filteredBarcodes.map(item => (
            <Option key={item.key} value={item.barcode}>{item.barcode} ({item.code})</Option>
          ))}
        </Select>
      </div>
    </div>
  );
};

export default FilterToolbar;
