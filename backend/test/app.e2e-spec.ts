import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication, HttpStatus, ValidationPipe } from '@nestjs/common';
const request = require('supertest'); 
import { AppModule } from './../src/app.module';
import { PrismaService } from './../src/prisma/prisma.service'; 
import * as fs from 'fs';
import * as path from 'path';

// --- DATA DUMMY UNTUK TESTING ---
const SELLER_EMAIL = 'seller_e2e_test@its.ac.id';
const SELLER_PASS = 'StrongP@ssword123';
const DUMMY_PRODUCT_NAME = 'Test Product for CRUD';
const IMAGE_PATH = path.resolve(__dirname, 'foto.jpg'); 

const SMALL_IMAGE_BUFFER = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYGDYDwAAABYBLjS4oZkAAAAASUVORK5CYII=', 'base64');
const OVERSIZED_BUFFER = Buffer.alloc(1024 * 1024 * 6); // 6MB (melebihi batas 5MB)
const NON_IMAGE_BUFFER = Buffer.from('Just text file content.');

describe('E-Commerce E2E Flow (FINAL AUDIT)', () => {
  let app: INestApplication;
  let prisma: PrismaService;
  let sellerToken: string;
  let productId: number; 
  const nonExistentId = 99999; 

  // --- ARRANGE: SETUP APLIKASI DAN BERSIHKAN DB ---
  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    app.useGlobalPipes(new ValidationPipe({ whitelist: true, transform: true })); 
    await app.init();
    
    prisma = app.get<PrismaService>(PrismaService);
    
    // BERSIHKAN SEMUA DATA
    await prisma.cartItem.deleteMany();
    await prisma.cart.deleteMany();
    await prisma.orderItem.deleteMany();
    await prisma.order.deleteMany();
    await prisma.product.deleteMany();
    await prisma.user.deleteMany();
    
    // Pastikan foto.jpg ada
    if (!fs.existsSync(IMAGE_PATH)) {
        fs.writeFileSync(IMAGE_PATH, SMALL_IMAGE_BUFFER);
    }

    // Register & Login Test User
    await request(app.getHttpServer()).post('/auth/register').send({ email: SELLER_EMAIL, password: SELLER_PASS, role: 'SELLER' });
    const loginResponse = await request(app.getHttpServer()).post('/auth/login').send({ email: SELLER_EMAIL, password: SELLER_PASS });
    sellerToken = loginResponse.body.access_token;
  });

  afterAll(async () => {
    await prisma.cartItem.deleteMany();
    await prisma.cart.deleteMany();
    await prisma.orderItem.deleteMany();
    await prisma.order.deleteMany();
    await prisma.product.deleteMany();
    await prisma.user.deleteMany();
    await app.close();
  });

  // --- ACT & ASSERT: SKENARIO AUTH DAN CRUD LENGKAP ---

  // TEST 1: File upload with authentication → success (201)
  it('1. POST /products - Should create product (E2E Flow)', async () => {
    const response = await request(app.getHttpServer())
      .post('/products')
      .set('Authorization', `Bearer ${sellerToken}`)
      .field('name', DUMMY_PRODUCT_NAME)
      .field('description', 'Deskripsi produk untuk tes E2E')
      .field('price', '1000')
      .field('stock', '50')
      .field('category', 'Test')
      .attach('files', IMAGE_PATH);
    
    expect(response.status).toBe(HttpStatus.CREATED);

    productId = response.body.id;
    expect(productId).toBeDefined();
    expect(response.body.images.length).toBeGreaterThan(0);
  });
  
  // TEST 2: File upload without authentication → fail (401)
  it('2. POST /products - Should fail without token (401 Unauthorized)', () => {
    return request(app.getHttpServer())
      .post('/products')
      .send({ name: 'Hacker Attempt', description: 'desc', stock: 1, price: 1, category: 'Test' })
      .expect(HttpStatus.UNAUTHORIZED);
  });

  // TEST 3: Create entity with missing required fields → fail (400)
  it('3. POST /products - Should fail with missing stock (400 Bad Request)', () => {
    return request(app.getHttpServer())
      .post('/products')
      .set('Authorization', `Bearer ${sellerToken}`)
      .field('name', 'Product Tanpa Stok')
      .field('description', 'Test desc') 
      .field('price', 10)
      .field('category', 'Test') 
      .attach('files', IMAGE_PATH)
      .expect(HttpStatus.BAD_REQUEST)
      .then(response => {
          expect(response.body.message).toEqual(expect.arrayContaining(['stock should not be empty']));
      });
  });
  
  // TEST 4: Upload file exceeding size limit → fail (400/413)
  it('4. POST /products - Should fail with oversized file (400 Bad Request)', () => {
      return request(app.getHttpServer())
        .post('/products')
        .set('Authorization', `Bearer ${sellerToken}`)
        .field('name', 'Oversized Test')
        .field('description', 'Test desc')
        .field('stock', 1)
        .field('price', 1)
        .field('category', 'Test')
        .attach('files', OVERSIZED_BUFFER, { filename: 'large.jpg' }) 
        .expect(HttpStatus.BAD_REQUEST)
        .then(response => {
             expect(response.body.message).toEqual(expect.stringContaining('current file size is 6291456, expected size is less than 5242880')); 
        });
  });

  // TEST 5: Get entity by ID that doesn’t exist → fail (404)
  it('5. GET /products/:id - Should fail for non-existent ID (404 Not Found)', () => {
    return request(app.getHttpServer())
      .get(`/products/${nonExistentId}`) 
      .expect(HttpStatus.NOT_FOUND);
  });

  // TEST 6: Get entity by ID that exists → success (200)
  it('6. GET /products/:id - Should return product detail (200 OK)', () => {
    return request(app.getHttpServer())
      .get(`/products/${productId}`) 
      .expect(HttpStatus.OK)
      .then(response => {
        expect(response.body.name).toEqual(DUMMY_PRODUCT_NAME);
      });
  });

  // TEST 7: Update entity as owner → success (200)
  it('7. PATCH /products/:id - Should successfully update product name (200 OK)', () => {
    const newName = 'Updated Product Name';
    return request(app.getHttpServer())
      .patch(`/products/${productId}`)
      .set('Authorization', `Bearer ${sellerToken}`)
      .send({ name: newName })
      .expect(HttpStatus.OK)
      .then(response => {
        expect(response.body.name).toEqual(newName);
      });
  });

  // TEST 8: Delete entity as owner → success (200)
  it('8. DELETE /products/:id - Should successfully delete the product (200 OK)', async () => {
      await request(app.getHttpServer())
          .delete(`/products/${productId}`)
          .set('Authorization', `Bearer ${sellerToken}`)
          .expect(HttpStatus.OK);
          
      // CEK: Produk benar-benar hilang (WAJIB 404)
      await request(app.getHttpServer())
          .get(`/products/${productId}`)
          .expect(HttpStatus.NOT_FOUND);
  });

  // TEST 9: Upload non-image file → fail (400)
  it('9. POST /products - Should fail with non-image file (400 Bad Request)', () => {
    return request(app.getHttpServer())
      .post('/products')
      .set('Authorization', `Bearer ${sellerToken}`)
      .field('name', 'Text File Test')
      .field('description', 'Test desc')
      .field('stock', 1)
      .field('price', 1)
      .field('category', 'Test')
      .attach('files', NON_IMAGE_BUFFER, { filename: 'test.txt' })
      .expect(HttpStatus.BAD_REQUEST)
      .then(response => {
          expect(response.body.message).toEqual(expect.stringContaining('File type is not supported'));
      });
  });

});