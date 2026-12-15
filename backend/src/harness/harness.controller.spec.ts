import { Test, TestingModule } from '@nestjs/testing';
import { HarnessController } from './harness.controller.js';

describe('HarnessController', () => {
  let controller: HarnessController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [HarnessController],
    }).compile();

    controller = module.get<HarnessController>(HarnessController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
