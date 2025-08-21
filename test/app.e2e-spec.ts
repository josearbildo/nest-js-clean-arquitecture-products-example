import { Test, TestingModule } from '@nestjs/testing';
import { ProductService } from '../src/Core/Services/ProductService';
import { ProductRepositoryImplementMock as ProductRepositoryImplementHttpMock } from '../src/MockInfrastructure/Http/ProductRepositoryImplementMock';
import { ProductRepositoryImplementMock as ProductRepositoryImplementDBMock } from '../src/MockInfrastructure/TypeOrm/RepositoryImplement/ProductRepositoryImplementMock';
import { ProductRawRepository } from '../src/Core/Repositories/ProductRawRepository';
import { ProductRepository } from '../src/Core/Repositories/ProductRepository';
import { SynchronizeProductsUseCase } from '../src/Application/UseCases/SynchronizeProductsUseCase';
import { GetProductsUseCase } from '../src/Application/UseCases/GetProductsUseCase';
import { RemoveProductUseCase } from '../src/Application/UseCases/RemoveProductUseCase';
import { GetReportsUseCase } from '../src/Application/UseCases/GetReportsUseCase';
import { AppController } from '../src/Interface/NestJs/Rest/app.controller';
import { TokenController } from '../src/Interface/NestJs/Rest/token.controller';
import { JwtModule } from '@nestjs/jwt';
import { ScheduleProvider } from '../src/Interface/NestJs/Scheduler/schedule.provider';
import { Product } from '../src/Core/Entities/Product';

describe('MainModule with controllers and mocks', () => {
  let moduleRef: TestingModule;
  let appController: AppController;
  let tokenController: TokenController;
  let scheduleProvider: ScheduleProvider;

  beforeEach(async () => {
    moduleRef = await Test.createTestingModule({
      imports: [
        JwtModule.register({
          secret: 'TEST',
          signOptions: { expiresIn: '1h' },
        }),
      ],
      controllers: [AppController, TokenController],
      providers: [
        ScheduleProvider,
        {
          provide: 'ProductRepositoryDatabase',
          useClass: ProductRepositoryImplementDBMock,
        },
        {
          provide: 'ProductRepositoryHttp',
          useClass: ProductRepositoryImplementHttpMock,
        },
        {
          provide: 'ProductService',
          useFactory: (
            productRawRepository: ProductRawRepository,
            productRepository: ProductRepository,
          ) => new ProductService(productRawRepository, productRepository),
          inject: ['ProductRepositoryHttp', 'ProductRepositoryDatabase'],
        },
        {
          provide: 'SYNCHRONIZE_PRODUCTS_USE_CASE',
          useFactory: (service: ProductService) =>
            new SynchronizeProductsUseCase(service),
          inject: ['ProductService'],
        },
        {
          provide: 'GET_PRODUCTS_USE_CASE',
          useFactory: (service: ProductService) =>
            new GetProductsUseCase(service),
          inject: ['ProductService'],
        },
        {
          provide: 'DISABLE_PRODUCT_USE_CASE',
          useFactory: (service: ProductService) =>
            new RemoveProductUseCase(service),
          inject: ['ProductService'],
        },
        {
          provide: 'GET_PRODUCT_REPORT_USE_CASE',
          useFactory: (service: ProductService) =>
            new GetReportsUseCase(service),
          inject: ['ProductService'],
        },
      ],
    }).compile();

    appController = moduleRef.get<AppController>(AppController);
    scheduleProvider = moduleRef.get<ScheduleProvider>(ScheduleProvider);
    tokenController = moduleRef.get<TokenController>(TokenController);
  });

  it('should synchronize products using mocks', async () => {
    await scheduleProvider.getHello();
  });

  it('should call a method in AppController', async () => {
    const products = await appController.findAll({ limit: 5, page: 1 });
    expect(products).toHaveProperty('pagination');
    expect(products).toHaveProperty('data');
    expect(products.data.length > 0).toBe(true);
    for (const product of products.data) {
      expect(product).toBeInstanceOf(Product);
    }
  });

  it('should disable a product', async () => {
    const result = await appController.remove('HTFTZLCL');
    expect(result).toHaveProperty('success');
    expect(result.success).toBe(false);
  });

  it('should get product reports', async () => {
    const brand = 'samsung';
    const report = await appController.getReports();
    expect(report).toHaveProperty('total');
    expect(report).toHaveProperty('deletedProducts');
    expect(report).toHaveProperty('undeletedProducts');
    expect(report).toHaveProperty(brand);
  });

  it('should call a method in TokenController', () => {
    const tokenResult = tokenController.generate({
      email: 'cosner1@gmail.com',
    });
    expect(tokenResult).toHaveProperty('token');
  });
});
