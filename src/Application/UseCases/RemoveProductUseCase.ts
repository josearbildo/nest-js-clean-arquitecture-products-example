import { ProductService } from '../../Core/Services/ProductService';

export interface GetProductsUseCaseResponse {
  success: boolean;
}

export interface RemoveProductUseCasePort {
  execute(sku: string): Promise<GetProductsUseCaseResponse>;
}

export class RemoveProductUseCase implements RemoveProductUseCasePort {
  constructor(private readonly productService: ProductService) {}

  async execute(sku: string): Promise<GetProductsUseCaseResponse> {
    return this.productService
      .removeProduct(sku)
      .then((result) => ({ success: result }));
  }
}
