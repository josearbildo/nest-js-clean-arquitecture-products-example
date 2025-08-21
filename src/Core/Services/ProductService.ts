import { ProductRawRepository } from '../Repositories/ProductRawRepository';
import { RawProduct } from '../Entities/RawProduct';
import { ProductRepository } from '../Repositories/ProductRepository';
import { Product } from '../Entities/Product';

export class ProductService {
  constructor(
    private readonly productHttpRepository: ProductRawRepository,
    private readonly productDataBaseRepository: ProductRepository,
  ) {}

  async getProductsFromOrigin(): Promise<RawProduct> {
    return await this.productHttpRepository.getAll();
  }

  async getProducts(
    limit?: number,
    page?: number,
    filterBy?: {
      name?: string;
      category?: string;
      priceRange?: { min?: number; max?: number };
    },
  ): Promise<Product[]> {
    return await this.productDataBaseRepository.getAll(limit, page, filterBy);
  }

  async removeProduct(sku: string) {
    return this.productDataBaseRepository.remove(sku);
  }

  async persistProducts(products: Product[]): Promise<boolean> {
    const models = products.map((product) => product.ToModel());
    await this.productDataBaseRepository.bulkPersist(models);
    return true;
  }

  async getMetricsForProductByState(): Promise<{
    total: number;
    undeleted: number;
    deleted: number;
  }> {
    return this.productDataBaseRepository.getMetricsForProductByState();
  }
  async getMetricProductByBrand(brand: string): Promise<number> {
    return this.productDataBaseRepository.countProductsByBrand(brand);
  }
}
