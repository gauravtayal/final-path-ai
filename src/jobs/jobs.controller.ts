import { Body, Controller, Post } from '@nestjs/common';
import { JobsService } from './jobs.service';

@Controller('jobs')
export class JobsController {
  constructor(private jobsService: JobsService) {}

  @Post('process')
  async processJob(@Body('jd') jd: string) {
    return this.jobsService.processJob(jd);
  }
  @Post('pipeline')
  async runPipeline() {
    return this.jobsService.runJobPipeline();
  }
}
