import { useMemo } from 'react';
import Tree from 'react-d3-tree';
import type { Case } from '../../../shared/types';
import './CaseVisualization.css';

interface CaseVisualizationProps {
  case: Case;
}

interface TreeNode {
  name: string;
  attributes?: Record<string, string>;
  children?: TreeNode[];
}

function CaseVisualization({ case: caseData }: CaseVisualizationProps) {
  const treeData = useMemo(() => {
    const buildTree = (): TreeNode => {
      return {
        name: `Case: ${caseData.id.slice(0, 8)}`,
        attributes: {
          Type: 'Medical Case',
          Specimens: caseData.specimens.length.toString(),
        },
        children: caseData.specimens.map((specimen, sIndex) => ({
          name: `Specimen ${sIndex + 1}`,
          attributes: {
            ID: specimen.id.slice(0, 8),
            Blocks: specimen.blocks.length.toString(),
          },
          children: specimen.blocks.map((block, bIndex) => ({
            name: `Block ${bIndex + 1}`,
            attributes: {
              ID: block.id.slice(0, 8),
              Slides: block.slides.length.toString(),
            },
            children: block.slides.map((slide, slIndex) => ({
              name: `Slide ${slIndex + 1}`,
              attributes: {
                ID: slide.id.slice(0, 8),
                Staining: slide.staining,
              },
            })),
          })),
        })),
      };
    };

    return buildTree();
  }, [caseData]);

  const renderCustomNode = ({ nodeDatum }: any) => (
    <g>
      <circle r={20} fill="#3b82f6" stroke="#1e40af" strokeWidth="2" />
      <text fill="white" strokeWidth="0" x="0" y="5" textAnchor="middle" fontSize="14px">
        {nodeDatum.name.charAt(0)}
      </text>
      <text fill="#1f2937" x="30" y="5" fontSize="14px" fontWeight="bold">
        {nodeDatum.name}
      </text>
      {nodeDatum.attributes && (
        <g>
          {Object.entries(nodeDatum.attributes).map(([key, value], index) => (
            <text
              key={key}
              fill="#6b7280"
              x="30"
              y={20 + index * 15}
              fontSize="12px"
            >
              {key}: {value}
            </text>
          ))}
        </g>
      )}
    </g>
  );

  return (
    <div className="visualization-container">
      <div className="tree-wrapper">
        <Tree
          data={treeData}
          orientation="vertical"
          pathFunc="step"
          translate={{ x: 400, y: 50 }}
          separation={{ siblings: 1.5, nonSiblings: 2 }}
          nodeSize={{ x: 300, y: 150 }}
          renderCustomNodeElement={renderCustomNode}
          zoom={0.8}
          enableLegacyTransitions
        />
      </div>
      <div className="legend">
        <h3>Legend</h3>
        <div className="legend-item">
          <span className="legend-icon">🏥</span> Case (Root)
        </div>
        <div className="legend-item">
          <span className="legend-icon">🧪</span> Specimen
        </div>
        <div className="legend-item">
          <span className="legend-icon">📦</span> Block
        </div>
        <div className="legend-item">
          <span className="legend-icon">🔬</span> Slide (with staining)
        </div>
      </div>
    </div>
  );
}

export default CaseVisualization;
