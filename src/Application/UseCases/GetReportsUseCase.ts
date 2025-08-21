import { ProductService } from '../../Core/Services/ProductService';

export interface GetProductsUseCaseResponse {
  total: string;
  deletedProducts: string;
  undeletedProducts: string;

  [key: string]: string;
}

export interface GetReportsUseCasePort {
  execute(brand: string): Promise<GetProductsUseCaseResponse>;
}

export class GetReportsUseCase implements GetReportsUseCasePort {
  constructor(private readonly productService: ProductService) {}

  async execute(brand: string): Promise<GetProductsUseCaseResponse> {
    const [{ deleted, undeleted, total }, byBrand] = await Promise.all([
      this.productService.getMetricsForProductByState(),
      this.productService.getMetricProductByBrand(brand),
    ]);

    // NOTE -> This logic should be abstracted in a domain Entity, due the time I'm jumping
    return {
      total: `${total}`,
      deletedProducts: `${total > 0 ? ((deleted / total) * 100).toFixed(2) : 0} %`,
      undeletedProducts: `${total > 0 ? ((undeleted / total) * 100).toFixed(2) : 0} %`,
      [`${brand}`]: `${total > 0 ? (byBrand / total) * 100 : 0} %`,
    };
  }
}
