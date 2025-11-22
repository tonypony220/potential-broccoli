import type { Case } from '../../../shared/types';
import './CaseList.css';

interface CaseListProps {
  cases: Case[];
  selectedCase: Case | null;
  onSelectCase: (caseData: Case) => void;
}

function CaseList({ cases, selectedCase, onSelectCase }: CaseListProps) {
  if (cases.length === 0) {
    return (
      <div className="empty-list">
        <p>No cases yet. Create your first case! 👆</p>
      </div>
    );
  }

  const getCaseStats = (caseData: Case) => {
    const specimenCount = caseData.specimens.length;
    const blockCount = caseData.specimens.reduce((sum, s) => sum + s.blocks.length, 0);
    const slideCount = caseData.specimens.reduce(
      (sum, s) => sum + s.blocks.reduce((bSum, b) => bSum + b.slides.length, 0),
      0
    );
    return { specimenCount, blockCount, slideCount };
  };

  return (
    <div className="case-list">
      {cases.map((caseData) => {
        const stats = getCaseStats(caseData);
        const isSelected = selectedCase?.id === caseData.id;

        return (
          <div
            key={caseData.id}
            className={`case-item ${isSelected ? 'selected' : ''}`}
            onClick={() => onSelectCase(caseData)}
          >
            <div className="case-id">Case ID: {caseData.id.slice(0, 8)}...</div>
            <div className="case-stats">
              <span title="Specimens">🧪 {stats.specimenCount}</span>
              <span title="Blocks">📦 {stats.blockCount}</span>
              <span title="Slides">🔬 {stats.slideCount}</span>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default CaseList;
