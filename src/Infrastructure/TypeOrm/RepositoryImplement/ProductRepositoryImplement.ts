import {
  Product as ProductDomain,
  ProductModel,
} from '../../../Core/Entities/Product';
import {
  Between,
  FindOptionsWhere,
  ILike,
  LessThanOrEqual,
  MoreThanOrEqual,
  Repository,
} from 'typeorm';
import { Product } from '../Entities/Product';
import { AppDataSource } from '../../../../data-source';
import { ProductRepository } from '../../../Core/Repositories/ProductRepository';

export class ProductRepositoryImplement implements ProductRepository {
  private readonly productRepo: Repository<Product>;

  constructor() {
    this.productRepo = AppDataSource.getRepository(Product);
  }

  async getAll(
    limit = 5,
    page = 1,
    filterBy?: {
      name?: string;
      category?: string;
      priceRange?: { min?: number; max?: number };
    },
  ): Promise<ProductDomain[]> {
    const where: FindOptionsWhere<Product> = {};
    where.state = 1;
    if (filterBy?.name) {
      where.name = ILike(`%${filterBy.name}%`);
    }

    if (filterBy?.category) {
      where.category = ILike(`%${filterBy.category}%`);
    }

    if (filterBy?.priceRange) {
      const { min, max } = filterBy.priceRange;
      if (min !== undefined && max !== undefined) {
        where.price = Between(min, max);
      } else if (min !== undefined) {
        where.price = MoreThanOrEqual(min);
      } else if (max !== undefined) {
        where.price = LessThanOrEqual(max);
      }
    }

    const [result] = await this.productRepo.findAndCount({
      where,
      take: limit,
      skip: (page - 1) * limit,
      order: { createdAt: 'DESC' },
    });

    return result.map((product) => product.toDomain());
  }

  async persist(productModel: ProductModel) {
    const product = this.productRepo.create(productModel);
    const persist = await this.productRepo.save(product);
    return persist.id;
  }

  async bulkPersist(models: ProductModel[]) {
    const entities = models.map((modelProduct) =>
      Product.fromDomain(modelProduct),
    );

    await this.productRepo
      .createQueryBuilder()
      .insert()
      .into(Product)
      .values(entities)
      .orUpdate(
        [
          'name',
          'brand',
          'model',
          'category',
          'color',
          'price',
          'currency',
          'stock',
        ],
        ['sku'],
      )
      .execute();
  }

  // actually disable
  async remove(sku: string): Promise<boolean> {
    const where: FindOptionsWhere<Product> = {};

    if (sku) {
      where.sku = sku;
      return await this.productRepo
        .update({ sku }, { state: 0 })
        .then((result) => {
          return !!(result && result.affected && result.affected > 0);
        });
    }
    return Promise.resolve(false);
  }

  async getMetricsForProductByState(): Promise<{
    total: number;
    undeleted: number;
    deleted: number;
  }> {
    const queryBuilder = this.productRepo.createQueryBuilder('product');

    const result: { total: string; undeleted: string; deleted: string } =
      (await queryBuilder
        .select('COUNT(*)', 'total')
        .addSelect(
          `SUM(CASE WHEN product.state = 0 THEN 1 ELSE 0 END)`,
          'deleted',
        )
        .addSelect(
          `SUM(CASE WHEN product.state = 1 THEN 1 ELSE 0 END)`,
          'undeleted',
        )
        .getRawOne()) || { total: '0', undeleted: '0', deleted: '0' };

    return {
      total: Number(result.total),
      deleted: Number(result.deleted),
      undeleted: Number(result.undeleted),
    };
  }

  async countProductsByBrand(brand: string): Promise<number> {
    const queryBuilder = this.productRepo.createQueryBuilder('product');
    const result: { total: string } = (await queryBuilder
      .select('COUNT(*)', 'total')
      .where('LOWER(product.brand) = LOWER(:brand)', { brand })
      .getRawOne()) || { total: '0' };
    return Number(result.total);
  }
}
