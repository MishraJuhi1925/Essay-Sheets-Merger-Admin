export const generateData = () => {
  const data = [];
  const districts = ['Patna', 'Gaya', 'Muzaffarpur'];
  for (let i = 1; i <= 50; i++) {
    const district = districts[Math.floor(Math.random() * districts.length)];
    const prefix = district === 'Patna' ? 'PTN' : district === 'Gaya' ? 'GYA' : 'MZP';
    data.push({
      key: i.toString(),
      district: district,
      code: `${prefix}-00${(i % 5) + 1}`,
      barcode: `BC-${10000 + i * 7}`,
      pdfUrl: `https://example.com/downloads/school-${i}-report.pdf`,
    });
  }
  return data;
};

export const allData = generateData();
