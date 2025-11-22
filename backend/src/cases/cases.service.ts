import { Injectable } from '@nestjs/common';
import { promises as fs } from 'fs';
import { join } from 'path';
import { randomUUID } from 'crypto';
import { 
  Case, 
  CreateCaseDto, 
  Specimen, 
  Block, 
  Slide 
} from '../../../shared/types';

const DATA_FILE_PATH = join(__dirname, '../../data.json');

@Injectable()
export class CasesService {
  /**
   * Read cases from the JSON file
   */
  private async readCases(): Promise<Case[]> {
    try {
      const data = await fs.readFile(DATA_FILE_PATH, 'utf-8');
      return JSON.parse(data);
    } catch (error) {
      // If file doesn't exist, return empty array
      if (error.code === 'ENOENT') {
        return [];
      }
      throw error;
    }
  }

  /**
   * Write cases to the JSON file
   */
  private async writeCases(cases: Case[]): Promise<void> {
    await fs.writeFile(DATA_FILE_PATH, JSON.stringify(cases, null, 2), 'utf-8');
  }

  /**
   * Create a new case with full hierarchy
   */
  async createCase(createCaseDto: CreateCaseDto): Promise<Case> {
    const cases = await this.readCases();

    // Build the case with generated IDs
    const newCase: Case = {
      id: randomUUID(),
      specimens: createCaseDto.specimens.map((specimenDto) => {
        const specimen: Specimen = {
          id: randomUUID(),
          blocks: specimenDto.blocks.map((blockDto) => {
            const block: Block = {
              id: randomUUID(),
              slides: blockDto.slides.map((slideDto) => {
                const slide: Slide = {
                  id: randomUUID(),
                  staining: slideDto.staining,
                };
                return slide;
              }),
            };
            return block;
          }),
        };
        return specimen;
      }),
    };

    cases.push(newCase);
    await this.writeCases(cases);

    return newCase;
  }

  /**
   * Get all cases
   */
  async getAllCases(): Promise<Case[]> {
    return await this.readCases();
  }

  /**
   * Get a specific case by ID
   */
  async getCaseById(id: string): Promise<Case | null> {
    const cases = await this.readCases();
    return cases.find((c) => c.id === id) || null;
  }
}
