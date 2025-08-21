import {
  Controller,
  Delete,
  Get,
  Inject,
  Query,
  UseGuards,
} from '@nestjs/common';
import { type GetProductsUseCasePort } from '../../../Application/UseCases/GetProductsUseCase';
import { type RemoveProductUseCasePort } from '../../../Application/UseCases/RemoveProductUseCase';
import { ApiPropertyOptional } from '@nestjs/swagger';
import { JwtGuard } from '../Guards/JwtGuard';
import { type GetReportsUseCasePort } from '../../../Application/UseCases/GetReportsUseCase';

export class FindProductsQuery {
  @ApiPropertyOptional({ example: 1, description: 'Página actual' })
  page?: number;

  @ApiPropertyOptional()
  limit?: number;

  @ApiPropertyOptional()
  name?: string;

  @ApiPropertyOptional()
  category?: string;

  @ApiPropertyOptional()
  minPrice?: number;

  @ApiPropertyOptional()
  maxPrice?: number;
}

@Controller('products')
export class AppController {
  constructor(
    @Inject('GET_PRODUCTS_USE_CASE')
    private readonly getProductsUseCasePort: GetProductsUseCasePort,
    @Inject('DISABLE_PRODUCT_USE_CASE')
    private readonly removeProductUseCasePort: RemoveProductUseCasePort,
    @Inject('GET_PRODUCT_REPORT_USE_CASE')
    private readonly getReportsUseCasePort: GetReportsUseCasePort,
  ) {}

  @Get()
  async findAll(@Query() query: FindProductsQuery) {
    const page = query.page && query.page > 0 ? query.page : 1;
    const limit = query.limit && query.limit > 0 ? Math.min(query.limit, 5) : 5;

    const { name, category, minPrice, maxPrice } = query;
    return await this.getProductsUseCasePort.execute({
      page,
      limit,
      filters: {
        name,
        category,
        priceRange: { min: minPrice, max: maxPrice },
      },
    });
  }

  @Delete()
  async remove(@Query('sku') sku: string) {
    return this.removeProductUseCasePort.execute(sku);
  }

  @Get('reports')
  @UseGuards(JwtGuard)
  async getReports() {
    return this.getReportsUseCasePort.execute('samsung');
  }
}
