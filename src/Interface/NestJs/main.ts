import { NestFactory } from '@nestjs/core';
import { AppDataSource } from '../../../data-source';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import { MainModule } from './main.module';

async function bootstrap() {
  await AppDataSource.initialize()
    .then(() => {
      console.log('Datasource initialized');
    })
    .catch((err) => {
      console.error('Datasource could not be initialized', err);
    });
  const app = await NestFactory.create(MainModule);

  const config = new DocumentBuilder()
    .setTitle('Products')
    .setVersion('1.0')
    .build();

  const documentFactory = () => SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api/docs', app, documentFactory);

  await app.listen(process.env.PORT ?? 3000);
}

bootstrap();
