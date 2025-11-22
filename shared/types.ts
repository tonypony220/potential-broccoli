export interface Slide {
  id: string;
  staining: string;
}

export interface Block {
  id: string;
  slides: Slide[];
}

export interface Specimen {
  id: string;
  blocks: Block[];
}

export interface Case {
  id: string;
  specimens: Specimen[];
}

export interface CreateSlideDto {
  staining: string;
}

export interface CreateBlockDto {
  slides: CreateSlideDto[];
}

export interface CreateSpecimenDto {
  blocks: CreateBlockDto[];
}

export interface CreateCaseDto {
  specimens: CreateSpecimenDto[];
}
