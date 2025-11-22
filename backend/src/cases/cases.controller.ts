import { Controller, Get, Post, Body, Param, HttpException, HttpStatus } from '@nestjs/common';
import { CasesService } from './cases.service';
import { CreateCaseDto, Case } from '../../../shared/types';

@Controller('cases')
export class CasesController {
  constructor(private readonly casesService: CasesService) {}

  @Post()
  async createCase(@Body() createCaseDto: CreateCaseDto): Promise<Case> {
    try {
      return await this.casesService.createCase(createCaseDto);
    } catch (error) {
      throw new HttpException(
        error.message || 'Failed to create case',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  @Get()
  async getAllCases(): Promise<Case[]> {
    try {
      return await this.casesService.getAllCases();
    } catch (error) {
      throw new HttpException(
        error.message || 'Failed to retrieve cases',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  @Get(':id')
  async getCaseById(@Param('id') id: string): Promise<Case> {
    try {
      const caseData = await this.casesService.getCaseById(id);
      if (!caseData) {
        throw new HttpException('Case not found', HttpStatus.NOT_FOUND);
      }
      return caseData;
    } catch (error) {
      if (error instanceof HttpException) {
        throw error;
      }
      throw new HttpException(
        error.message || 'Failed to retrieve case',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }
}
