import { Product, ProductModel } from '../../../Core/Entities/Product';
import { ProductRepository } from '../../../Core/Repositories/ProductRepository';

const PRODUCTS_LIST_MODEL: ProductModel[] = [
  {
    id: 30,
    sku: 'HTFTZLCL',
    name: 'Apple Mi Watch',
    brand: 'Samsung',
    model: 'Mi Watch',
    category: 'Smartwatch',
    color: 'Red',
    price: 1108.65,
    currency: 'HTFTZLCL',
    stock: 155,
    createdAt: new Date('2025-08-20T21:53:55.740Z'),
    updatedAt: new Date('2025-08-21T00:00:19.956Z'),
    state: 1,
  },
  {
    id: 39,
    sku: '7MHVICRU',
    name: 'Apple Vivoactive 4',
    brand: 'Apple',
    model: 'Vivoactive 4',
    category: 'Smartwatch',
    color: 'Silver',
    price: 372.54,
    currency: '7MHVICRU',
    stock: 67,
    createdAt: new Date('2025-08-20T21:53:55.740Z'),
    updatedAt: new Date('2025-08-21T00:00:19.956Z'),
    state: 1,
  },
  {
    id: 64,
    sku: 'A6BO02OL',
    name: 'Apple Gear S3',
    brand: 'Apple',
    model: 'Gear S3',
    category: 'Smartwatch',
    color: 'Red',
    price: 313.62,
    currency: 'A6BO02OL',
    stock: 50,
    createdAt: new Date('2025-08-20T21:53:55.740Z'),
    updatedAt: new Date('2025-08-21T00:00:19.956Z'),
    state: 1,
  },
  {
    id: 72,
    sku: '8WLMTEIS',
    name: 'Apple OM-D E-M10',
    brand: 'Apple',
    model: 'OM-D E-M10',
    category: 'Camera',
    color: 'Blue',
    price: 419.43,
    currency: '8WLMTEIS',
    stock: 101,
    createdAt: new Date('2025-08-20T21:53:55.740Z'),
    updatedAt: new Date('2025-08-21T00:00:19.956Z'),
    state: 0,
  },
];

export class ProductRepositoryImplementMock implements ProductRepository {
  bulkPersist(productModel: ProductModel[]): Promise<void> {
    return Promise.resolve();
  }

  countProductsByBrand(brand: string): Promise<number> {
    const count = PRODUCTS_LIST_MODEL.filter(
      (product) => product.brand === brand,
    ).length;
    return Promise.resolve(count);
  }

  async getAll(
    limit?: number,
    page?: number,
    filterBy?: {
      name?: string;
      category?: string;
      priceRange?: { min?: number; max?: number };
    },
  ): Promise<Product[]> {
    return PRODUCTS_LIST_MODEL.map((productModel) =>
      Product.BuildEntity(productModel),
    );
  }

  getMetricsForProductByState(): Promise<{
    total: number;
    undeleted: number;
    deleted: number;
  }> {
    return Promise.resolve({
      deleted: PRODUCTS_LIST_MODEL.filter((product) => product.state === 0)
        .length,
      total: PRODUCTS_LIST_MODEL.length,
      undeleted: PRODUCTS_LIST_MODEL.filter((product) => product.state === 1)
        .length,
    });
  }

  persist(productModel: ProductModel): Promise<number> {
    return Promise.resolve(0);
  }

  remove(sku: string): Promise<boolean> {
    return Promise.resolve(false);
  }
}
