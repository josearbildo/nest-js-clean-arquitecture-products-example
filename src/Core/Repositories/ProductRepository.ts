import { Product, ProductModel } from '../Entities/Product';

export interface ProductRepository {
  getAll(
    limit?: number,
    page?: number,
    filterBy?: {
      name?: string;
      category?: string;
      priceRange?: { min?: number; max?: number };
    },
  ): Promise<Product[]>;

  remove(sku: string): Promise<boolean>;

  persist(productModel: ProductModel): Promise<number>;

  bulkPersist(productModel: ProductModel[]): Promise<void>;

  getMetricsForProductByState(): Promise<{
    total: number;
    undeleted: number;
    deleted: number;
  }>;
  countProductsByBrand(brand: string): Promise<number>;
}
