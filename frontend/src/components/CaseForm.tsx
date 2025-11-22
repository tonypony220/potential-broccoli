import { useState } from 'react';
import type { CreateCaseDto, CreateSpecimenDto, CreateBlockDto, CreateSlideDto } from '../../../shared/types';
import './CaseForm.css';

interface CaseFormProps {
  onSubmit: (data: CreateCaseDto) => void;
  loading: boolean;
}

function CaseForm({ onSubmit, loading }: CaseFormProps) {
  const [specimens, setSpecimens] = useState<CreateSpecimenDto[]>([
    { blocks: [{ slides: [{ staining: '' }] }] }
  ]);

  const addSpecimen = () => {
    setSpecimens([...specimens, { blocks: [{ slides: [{ staining: '' }] }] }]);
  };

  const removeSpecimen = (specimenIndex: number) => {
    setSpecimens(specimens.filter((_, i) => i !== specimenIndex));
  };

  const addBlock = (specimenIndex: number) => {
    const updated = [...specimens];
    updated[specimenIndex].blocks.push({ slides: [{ staining: '' }] });
    setSpecimens(updated);
  };

  const removeBlock = (specimenIndex: number, blockIndex: number) => {
    const updated = [...specimens];
    updated[specimenIndex].blocks = updated[specimenIndex].blocks.filter((_, i) => i !== blockIndex);
    setSpecimens(updated);
  };

  const addSlide = (specimenIndex: number, blockIndex: number) => {
    const updated = [...specimens];
    updated[specimenIndex].blocks[blockIndex].slides.push({ staining: '' });
    setSpecimens(updated);
  };

  const removeSlide = (specimenIndex: number, blockIndex: number, slideIndex: number) => {
    const updated = [...specimens];
    updated[specimenIndex].blocks[blockIndex].slides = 
      updated[specimenIndex].blocks[blockIndex].slides.filter((_, i) => i !== slideIndex);
    setSpecimens(updated);
  };

  const updateStaining = (specimenIndex: number, blockIndex: number, slideIndex: number, staining: string) => {
    const updated = [...specimens];
    updated[specimenIndex].blocks[blockIndex].slides[slideIndex].staining = staining;
    setSpecimens(updated);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate that all slides have staining
    const allValid = specimens.every(specimen =>
      specimen.blocks.every(block =>
        block.slides.every(slide => slide.staining.trim() !== '')
      )
    );

    if (!allValid) {
      alert('Please fill in all staining fields');
      return;
    }

    onSubmit({ specimens });
  };

  const resetForm = () => {
    setSpecimens([{ blocks: [{ slides: [{ staining: '' }] }] }]);
  };

  return (
    <form className="case-form" onSubmit={handleSubmit}>
      <div className="specimens-container">
        {specimens.map((specimen, sIndex) => (
          <div key={sIndex} className="specimen-card">
            <div className="card-header">
              <h3>Specimen {sIndex + 1}</h3>
              {specimens.length > 1 && (
                <button
                  type="button"
                  onClick={() => removeSpecimen(sIndex)}
                  className="btn-remove"
                  title="Remove Specimen"
                >
                  ✕
                </button>
              )}
            </div>

            {specimen.blocks.map((block, bIndex) => (
              <div key={bIndex} className="block-card">
                <div className="card-header">
                  <h4>Block {bIndex + 1}</h4>
                  {specimen.blocks.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeBlock(sIndex, bIndex)}
                      className="btn-remove-small"
                      title="Remove Block"
                    >
                      ✕
                    </button>
                  )}
                </div>

                {block.slides.map((slide, slIndex) => (
                  <div key={slIndex} className="slide-row">
                    <label>
                      Slide {slIndex + 1}:
                      <input
                        type="text"
                        value={slide.staining}
                        onChange={(e) => updateStaining(sIndex, bIndex, slIndex, e.target.value)}
                        placeholder="e.g., H&E, IHC, PAS"
                        required
                      />
                    </label>
                    {block.slides.length > 1 && (
                      <button
                        type="button"
                        onClick={() => removeSlide(sIndex, bIndex, slIndex)}
                        className="btn-remove-small"
                        title="Remove Slide"
                      >
                        ✕
                      </button>
                    )}
                  </div>
                ))}

                <button
                  type="button"
                  onClick={() => addSlide(sIndex, bIndex)}
                  className="btn-add-small"
                >
                  + Add Slide
                </button>
              </div>
            ))}

            <button
              type="button"
              onClick={() => addBlock(sIndex)}
              className="btn-add"
            >
              + Add Block
            </button>
          </div>
        ))}
      </div>

      <button
        type="button"
        onClick={addSpecimen}
        className="btn-add-specimen"
      >
        + Add Specimen
      </button>

      <div className="form-actions">
        <button type="button" onClick={resetForm} className="btn-secondary" disabled={loading}>
          Reset
        </button>
        <button type="submit" className="btn-primary" disabled={loading}>
          {loading ? 'Creating...' : 'Create Case'}
        </button>
      </div>
    </form>
  );
}

export default CaseForm;
