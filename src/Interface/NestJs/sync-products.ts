import { NestFactory } from '@nestjs/core';
import { MainModule } from './main.module';
import { SynchronizeProductsUseCase } from '../../Application/UseCases/SynchronizeProductsUseCase';
import { AppDataSource } from '../../../data-source';

async function bootstrap() {
  await AppDataSource.initialize()
    .then(() => {
      console.log('Datasource initialized');
    })
    .catch((err) => {
      console.error('Datasource could not be initialized', err);
    });
  const appContext = await NestFactory.createApplicationContext(MainModule);

  try {
    const syncUseCase = appContext.get<SynchronizeProductsUseCase>(
      'SYNCHRONIZE_PRODUCTS_USE_CASE',
    );
    await syncUseCase.execute();
  } catch (err) {
    console.error('Error zzzzzzzzzz', err);
  } finally {
    await appContext.close();
  }
}

bootstrap();
