import { Controller, Get, Param, Query, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiHeader, ApiOperation, ApiTags } from '@nestjs/swagger';
import { LeadsService } from './leads.service';
import { ApiKeyOrJwtGuard } from '../../common/guards/api-key-or-jwt.guard';
import { RolesGuard } from '../../common/guards/roles.guard';
import { RequirePermissions } from '../../common/decorators/permissions.decorator';
import { LeadStage, type PaginationQuery } from '@algoguido/types';

@ApiTags('Academic Projects')
@Controller('academic-projects')
export class AcademicProjectsController {
  constructor(private readonly leadsService: LeadsService) {}

  @Get()
  @UseGuards(ApiKeyOrJwtGuard, RolesGuard)
  @RequirePermissions('leads:read')
  @ApiBearerAuth()
  @ApiHeader({ name: 'x-api-key', required: false, description: 'API key for lead.algoguido.com' })
  @ApiOperation({
    summary: 'Get structured Academic Project candidate applications (for lead.algoguido.com/academic-projects/)',
  })
  async findAll(
    @Query('page') page?: string,
    @Query('limit') limit?: string,
    @Query('search') search?: string,
    @Query('sortBy') sortBy?: string,
    @Query('sortOrder') sortOrder?: 'asc' | 'desc',
    @Query('stage') stage?: string,
    @Query('programType') programType?: string
  ) {
    const pagination: PaginationQuery = {
      page: page ? parseInt(page, 10) : 1,
      limit: limit ? parseInt(limit, 10) : 20,
      search,
      sortBy,
      sortOrder: sortOrder || 'desc',
    };
    return this.leadsService.findAcademicProjects(pagination, {
      stage: stage as LeadStage,
      programType,
    });
  }

  @Get(':id')
  @UseGuards(ApiKeyOrJwtGuard, RolesGuard)
  @RequirePermissions('leads:read')
  @ApiBearerAuth()
  @ApiHeader({ name: 'x-api-key', required: false, description: 'API key for lead.algoguido.com' })
  @ApiOperation({
    summary: 'Get single structured Academic Project candidate application by ID',
  })
  async findOne(@Param('id') id: string) {
    return this.leadsService.findOneAcademicProject(id);
  }
}
