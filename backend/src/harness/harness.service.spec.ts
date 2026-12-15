import { Test, TestingModule } from '@nestjs/testing';
import { HarnessService } from './harness.service.js';

describe('HarnessService', () => {
  let service: HarnessService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [HarnessService],
    }).compile();

    service = module.get<HarnessService>(HarnessService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
