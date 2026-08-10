import { Test, TestingModule } from '@nestjs/testing';
import { CartsController } from './carts.controller';

// File testing untuk CartsController
// Menggunakan Jest framework untuk unit testing
describe('CartsController', () => {
  let controller: CartsController;

  // Setup: membuat instance controller sebelum setiap test
  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [CartsController],
    }).compile();

    controller = module.get<CartsController>(CartsController);
  });

  // Test case: memastikan controller berhasil diinisialisasi
  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
