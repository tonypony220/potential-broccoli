import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { 
  Case, 
  CreateCaseDto
} from '../../../shared/types';

@Injectable()
export class CasesService {
  constructor(private prisma: PrismaService) {}

  /**
   * Create a new case with full hierarchy
   */
  async createCase(createCaseDto: CreateCaseDto): Promise<Case> {
    const newCase = await this.prisma.case.create({
      data: {
        specimens: {
          create: createCaseDto.specimens.map((specimenDto) => ({
            blocks: {
              create: specimenDto.blocks.map((blockDto) => ({
                slides: {
                  create: blockDto.slides.map((slideDto) => ({
                    staining: slideDto.staining,
                  })),
                },
              })),
            },
          })),
        },
      },
      include: {
        specimens: {
          include: {
            blocks: {
              include: {
                slides: true,
              },
            },
          },
        },
      },
    });

    return newCase;
  }

  /**
   * Get all cases
   */
  async getAllCases(): Promise<Case[]> {
    return await this.prisma.case.findMany({
      include: {
        specimens: {
          include: {
            blocks: {
              include: {
                slides: true,
              },
            },
          },
        },
      },
    });
  }

  /**
   * Get a specific case by ID
   */
  async getCaseById(id: string): Promise<Case | null> {
    return await this.prisma.case.findUnique({
      where: { id },
      include: {
        specimens: {
          include: {
            blocks: {
              include: {
                slides: true,
              },
            },
          },
        },
      },
    });
  }
}
