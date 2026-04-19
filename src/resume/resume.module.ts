import { Module } from '@nestjs/common';
import { ResumeService } from './resume.service';

@Module({
  providers: [ResumeService],
  exports: [ResumeService],
})
export class ResumeModule {}
