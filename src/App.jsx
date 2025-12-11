import React from 'react';
import useFetch from './hooks/useFetch';
import Card from './components/Card';

export default function App() {
  const API = 'https://tcas-assets.skooldio.com/tmp/mock_tcaster_api.json';
  const { data, loading, error } = useFetch(API);

  if (loading) return <div className="loading">กำลังโหลดข้อมูล...</div>;
  if (error) return <div className="error">โหลดข้อมูลล้มเหลว</div>;

  if (!Array.isArray(data)) return <div>ไม่มีข้อมูล</div>;

  return (
    <div className="page-wrap">
      {data.map((item) => (
        <Card key={item.id} item={item} />
      ))}
    </div>
  );
}
