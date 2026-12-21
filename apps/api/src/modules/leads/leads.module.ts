import { Module } from '@nestjs/common';
import { LeadsService } from './leads.service';
import { LeadsController } from './leads.controller';
import { AcademicProjectsController } from './academic-projects.controller';
import { IndustrialTrainingsController } from './industrial-trainings.controller';

@Module({
  controllers: [LeadsController, AcademicProjectsController, IndustrialTrainingsController],
  providers: [LeadsService],
  exports: [LeadsService],
})
export class LeadsModule {}
