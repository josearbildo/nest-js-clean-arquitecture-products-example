import { Inject, Injectable } from '@nestjs/common';
import { type SynchronizeProductsUseCasePort } from '../../../Application/UseCases/SynchronizeProductsUseCase';
import { Cron, CronExpression } from '@nestjs/schedule';

@Injectable()
export class ScheduleProvider {
  constructor(
    @Inject('SYNCHRONIZE_PRODUCTS_USE_CASE')
    private readonly synchronizeProductsUseCasePort: SynchronizeProductsUseCasePort,
  ) {}

  @Cron(CronExpression.EVERY_HOUR)
  async getHello(): Promise<void> {
    return await this.synchronizeProductsUseCasePort.execute();
  }
}
