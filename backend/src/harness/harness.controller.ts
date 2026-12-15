import { Controller, Get, Query } from '@nestjs/common';
import { HarnessService } from './harness.service.js';

@Controller('harness')
export class HarnessController {
  constructor(private readonly harness: HarnessService) {}

  @Get('run')
  async run(@Query('mode') mode = 'vulnerable') {
    return this.harness.run(mode);
  }
}