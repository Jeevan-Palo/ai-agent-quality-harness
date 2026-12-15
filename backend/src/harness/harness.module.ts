import { Module } from '@nestjs/common';
import { HarnessController } from './harness.controller.js';
import { HarnessService } from './harness.service.js';

@Module({
  controllers: [HarnessController],
  providers: [HarnessService]
})
export class HarnessModule {}
