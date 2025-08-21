import { ProductService } from '../../Core/Services/ProductService';
import { Product } from '../../Core/Entities/Product';

export interface GetProductsUseCaseResponse {
  pagination: {
    page: number;
    limit: number;
    total: number;
  };
  data: Product[];
}

interface GetProductsUseCaseProps {
  limit: number;
  page: number;
  filters?: {
    name?: string;
    category?: string;
    priceRange?: { min?: number; max?: number };
  };
}

export interface GetProductsUseCasePort {
  execute(props: GetProductsUseCaseProps): Promise<GetProductsUseCaseResponse>;
}

export class GetProductsUseCase implements GetProductsUseCasePort {
  constructor(private readonly productService: ProductService) {}

  async execute(
    props: GetProductsUseCaseProps,
  ): Promise<GetProductsUseCaseResponse> {
    const { limit, page, filters } = props;
    return this.productService
      .getProducts(limit, page, filters)
      .then((result) => {
        return {
          pagination: {
            page: page,
            limit: limit,
            total: result.length,
          },
          data: result,
        };
      });
  }
}
