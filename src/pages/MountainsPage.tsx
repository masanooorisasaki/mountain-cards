import { useState } from 'react';
import type { Mountain } from '../types';
import { useClimbRecords } from '../hooks/useClimbRecords';
import MountainList from '../components/MountainList';
import ClimbForm from '../components/ClimbForm';
import CardReveal from '../components/CardReveal';

export default function MountainsPage() {
  const { addRecord, isClimbed, getClimbedMountainIds } = useClimbRecords();
  const [selectedMountain, setSelectedMountain] = useState<Mountain | null>(null);
  const [revealMountain, setRevealMountain] = useState<Mountain | null>(null);
  const climbedIds = getClimbedMountainIds();

  const handleSelect = (mountain: Mountain) => {
    setSelectedMountain(mountain);
  };

  const handleSubmit = (date: string, memo: string) => {
    if (!selectedMountain) return;

    const wasFirstClimb = !isClimbed(selectedMountain.id);
    addRecord(selectedMountain.id, date, memo);
    setSelectedMountain(null);

    if (wasFirstClimb) {
      setRevealMountain(selectedMountain);
    }
  };

  const handleCancel = () => {
    setSelectedMountain(null);
  };

  return (
    <div>
      <h2 className="text-lg font-bold text-gray-800 mb-3">⛰️ 山一覧</h2>
      <MountainList climbedIds={climbedIds} onSelect={handleSelect} />

      {selectedMountain && (
        <ClimbForm
          mountain={selectedMountain}
          onSubmit={handleSubmit}
          onCancel={handleCancel}
        />
      )}

      {revealMountain && (
        <CardReveal
          mountain={revealMountain}
          onClose={() => setRevealMountain(null)}
        />
      )}
    </div>
  );
}
