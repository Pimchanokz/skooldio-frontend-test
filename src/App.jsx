import { useState } from 'react';
import { usePrograms } from './hooks/usePrograms';
import Card from './components/Card';

export default function App() {
  const API = 'https://tcas-assets.skooldio.com/tmp/mock_tcaster_api.json';
  const { programs, loading, error } = usePrograms(API);

  const [activeRound, setActiveRound] = useState(3);

  if (loading) return <div className="loading">กำลังโหลดข้อมูล...</div>;
  if (error) return <div className="error">โหลดข้อมูลล้มเหลว</div>;

  if (!Array.isArray(programs)) return <div>ไม่มีข้อมูล</div>;

  return (
    <div className="page-wrap">
      {programs.map((program) => (
        <Card
          key={program.id}
          program={program}
          activeIndex={activeRound}
          onRoundChange={setActiveRound}
        />

      ))}

    </div>
  );
}
