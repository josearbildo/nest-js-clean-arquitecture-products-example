import {
  Product as ProductDomain,
  ProductModel,
} from '../../../Core/Entities/Product';

import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  Index,
  Unique,
  Check,
} from 'typeorm';

@Entity('products')
@Unique(['sku'])
@Check(`"price" >= 0`)
@Check(`"stock" >= 0`)
export class Product {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'varchar', length: 50, nullable: false })
  @Index('idx_products_sku')
  sku: string;

  @Column({ type: 'varchar', length: 255, nullable: false })
  name: string;

  @Column({ type: 'varchar', length: 100, nullable: false })
  @Index('idx_products_brand')
  brand: string;

  @Column({ type: 'varchar', length: 100, nullable: false })
  model: string;

  @Column({ type: 'varchar', length: 100, nullable: false })
  @Index('idx_products_category')
  category: string;

  @Column({ type: 'varchar', length: 50, nullable: false })
  color: string;

  @Column({ type: 'decimal', precision: 10, scale: 2, nullable: false })
  @Index('idx_products_price')
  price: number;

  @Column({ type: 'varchar', length: 3, default: 'USD', nullable: false })
  currency: string;

  @Column({ type: 'int', default: 0, nullable: false })
  @Index('idx_products_stock')
  stock: number;

  @Column({ type: 'int', default: 1, nullable: false })
  state: number;

  @CreateDateColumn({
    type: 'timestamptz',
    default: () => 'CURRENT_TIMESTAMP',
    name: 'created_at',
  })
  createdAt: Date;

  @UpdateDateColumn({
    type: 'timestamptz',
    default: () => 'CURRENT_TIMESTAMP',
    name: 'updated_at',
  })
  updatedAt: Date;

  toDomain() {
    return ProductDomain.BuildEntity({
      id: this.id,
      sku: this.sku,
      name: this.name,
      brand: this.brand,
      model: this.model,
      category: this.category,
      color: this.color,
      price: parseFloat(this.price.toString()),
      currency: this.currency,
      stock: this.stock,
      createdAt: this.createdAt,
      updatedAt: this.updatedAt,
      state: this.state,
    });
  }
  static fromDomain(domain: ProductModel): Product {
    const entity = new Product();
    entity.id = domain.id;
    entity.sku = domain.sku;
    entity.name = domain.name;
    entity.brand = domain.brand;
    entity.model = domain.model;
    entity.category = domain.category;
    entity.color = domain.color;
    entity.price = domain.price;
    entity.currency = domain.currency;
    entity.stock = domain.stock;
    return entity;
  }
}
