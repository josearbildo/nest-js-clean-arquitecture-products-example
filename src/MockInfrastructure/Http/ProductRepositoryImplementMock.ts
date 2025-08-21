import { ProductRawRepository } from '../../Core/Repositories/ProductRawRepository';
import { RawProduct } from '../../Core/Entities/RawProduct';
import { CATALOG_PRODUCTS_RESPONSE_MOCK } from './MockResponse';

export class ProductRepositoryImplementMock implements ProductRawRepository {
  async getAll(): Promise<RawProduct> {
    return Promise.resolve(
      RawProduct.BuildEntity(CATALOG_PRODUCTS_RESPONSE_MOCK),
    );
  }
}
