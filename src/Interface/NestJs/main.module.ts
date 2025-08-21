import { Module } from '@nestjs/common';
import { AppController } from './Rest/app.controller';
import { SynchronizeProductsUseCase } from '../../Application/UseCases/SynchronizeProductsUseCase';
import { ProductService } from '../../Core/Services/ProductService';
import { ProductRawRepository } from '../../Core/Repositories/ProductRawRepository';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { ProductRepositoryImplement } from '../../Infrastructure/Http/ProductRepositoryImplement';
import { ProductRepositoryImplement as ProductRepositoryDatabaseImplement } from '../../Infrastructure/TypeOrm/RepositoryImplement/ProductRepositoryImplement';
import { ProductRepository } from '../../Core/Repositories/ProductRepository';
import { ScheduleModule } from '@nestjs/schedule';
import { ScheduleProvider } from './Scheduler/schedule.provider';
import { GetProductsUseCase } from '../../Application/UseCases/GetProductsUseCase';
import { RemoveProductUseCase } from '../../Application/UseCases/RemoveProductUseCase';
import { JwtModule } from '@nestjs/jwt';
import { TokenController } from './Rest/token.controller';
import { GetReportsUseCase } from '../../Application/UseCases/GetReportsUseCase';

const EXPIRES_IN = '1h';

@Module({
  imports: [
    ConfigModule.forRoot(),
    ScheduleModule.forRoot(),
    JwtModule.register({
      secret: process.env.JWT_SECRET,
      signOptions: { expiresIn: EXPIRES_IN },
    }),
  ],
  controllers: [AppController, TokenController],
  providers: [
    ScheduleProvider,
    {
      provide: 'ProductRepositoryDatabase',
      useClass: ProductRepositoryDatabaseImplement,
    },
    {
      provide: 'ProductRepositoryHttp',
      useClass: ProductRepositoryImplement,
    },
    {
      provide: 'ProductService',
      useFactory: (
        repositoryHttp: ProductRawRepository,
        repositoryDatabase: ProductRepository,
      ) => {
        return new ProductService(repositoryHttp, repositoryDatabase);
      },
      inject: ['ProductRepositoryHttp', 'ProductRepositoryDatabase'],
    },
    {
      provide: 'SYNCHRONIZE_PRODUCTS_USE_CASE',
      useFactory: (service: ProductService) => {
        return new SynchronizeProductsUseCase(service);
      },
      inject: ['ProductService'],
    },
    {
      provide: 'GET_PRODUCTS_USE_CASE',
      useFactory: (service: ProductService) => {
        return new GetProductsUseCase(service);
      },
      inject: ['ProductService'],
    },
    {
      provide: 'DISABLE_PRODUCT_USE_CASE',
      useFactory: (service: ProductService) => {
        return new RemoveProductUseCase(service);
      },
      inject: ['ProductService'],
    },
    {
      provide: 'GET_PRODUCT_REPORT_USE_CASE',
      useFactory: (service: ProductService) => {
        return new GetReportsUseCase(service);
      },
      inject: ['ProductService'],
    },
  ],
})
export class MainModule {}
