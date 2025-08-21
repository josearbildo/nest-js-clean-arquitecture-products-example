import { ProductService } from '../../Core/Services/ProductService';

export interface SynchronizeProductsUseCasePort {
  execute(): Promise<void>;
}

export class SynchronizeProductsUseCase implements SynchronizeProductsUseCase {
  constructor(private readonly productService: ProductService) {}

  async execute(): Promise<void> {
    console.log('Executing Syncronization');
    try {
      const result = await this.productService.getProductsFromOrigin();
      const products = result.items.map((item) => item.product);
      const resultDatabase =
        await this.productService.persistProducts(products);
      console.log('resultDatabase', resultDatabase);
      return Promise.resolve();
    } catch (e) {
      console.log('Something happened', e);
    }
  }
}
