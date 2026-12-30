import { Controller, Get,Header, Query } from '@nestjs/common';
import { HarnessService } from './harness.service.js';
import { renderReport } from './report.js';


@Controller('harness')
export class HarnessController {
  constructor(private readonly harness: HarnessService) {}

  @Get('run')
  async run(@Query('mode') mode = 'vulnerable') {
    return this.harness.run(mode);
  }

  @Get('report')
  @Header('Content-Type', 'text/html')
  async report(@Query('mode') mode = 'safe') {
    const run = await this.harness.run(mode);
    return renderReport(run);
  }

}