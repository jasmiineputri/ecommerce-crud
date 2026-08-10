import { Test, TestingModule } from '@nestjs/testing';
import { CartsService } from './carts.service';

// File testing untuk CartsService
// Menggunakan Jest framework untuk unit testing
describe('CartsService', () => {
  let service: CartsService;

  // Setup: membuat instance service sebelum setiap test
  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [CartsService],
    }).compile();

    service = module.get<CartsService>(CartsService);
  });

  // Test case: memastikan service berhasil diinisialisasi
  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
