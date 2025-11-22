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
  __rd3t?: { depth: number };
}

function CaseVisualization({ case: caseData }: CaseVisualizationProps) {
  const treeData = useMemo(() => {
    const buildTree = (): TreeNode => {
      return {
        name: `🏥 Case: ${caseData.id.slice(0, 8)}`,
        attributes: {
          Type: 'Medical Case',
          Specimens: caseData.specimens.length.toString(),
        },
        children: caseData.specimens.map((specimen, sIndex) => ({
          name: `🧪 Specimen ${sIndex + 1}`,
          attributes: {
            ID: specimen.id.slice(0, 8),
            Blocks: specimen.blocks.length.toString(),
          },
          children: specimen.blocks.map((block, bIndex) => ({
            name: `📦 Block ${bIndex + 1}`,
            attributes: {
              ID: block.id.slice(0, 8),
              Slides: block.slides.length.toString(),
            },
            children: block.slides.map((slide, slIndex) => ({
              name: `🔬 Slide ${slIndex + 1}`,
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

  const renderCustomNode = ({ nodeDatum }: any): JSX.Element => {
    // Determine node type based on tree depth
    const depth = nodeDatum.__rd3t?.depth || 0;
    let fillColor = '#3b82f6';
    
    if (depth === 0) fillColor = '#ef4444'; // Red for Case (root)
    else if (depth === 1) fillColor = '#10b981'; // Green for Specimen
    else if (depth === 2) fillColor = '#f59e0b'; // Orange for Block
    else if (depth === 3) fillColor = '#8b5cf6'; // Purple for Slide

    return (
      <g>
        <circle r={20} fill={fillColor} stroke={fillColor} strokeWidth="2" opacity="0.2" />
        <circle r={15} fill={fillColor} stroke="white" strokeWidth="2" />
        <text 
          fill="#1f2937" 
          x="25" 
          y="5" 
          fontSize="14px"
          style={{ fontWeight: 400 }}
        >
          {nodeDatum.name}
        </text>
        {nodeDatum.attributes && (
          <g>
            {Object.entries(nodeDatum.attributes).map(([key, value], index) => (
              <text
                key={key}
                fill="#6b7280"
                x="25"
                y={20 + index * 15}
                fontSize="11px"
                style={{ fontWeight: 300 }}
              >
                {key}: {String(value)}
              </text>
            ))}
          </g>
        )}
      </g>
    );
  };

  return (
    <div className="visualization-container">
      <div className="tree-wrapper">
        <Tree
          data={treeData}
          orientation="vertical"
          pathFunc="diagonal"
          translate={{ x: 400, y: 50 }}
          separation={{ siblings: 1.0, nonSiblings: 1.3 }}
          nodeSize={{ x: 300, y: 150 }}
          renderCustomNodeElement={renderCustomNode}
          zoom={0.8}
          enableLegacyTransitions
        />
      </div>
    </div>
  );
}

export default CaseVisualization;
