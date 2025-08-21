import { MigrationInterface, QueryRunner } from 'typeorm';

export class CreateProductsTable1755713393169 implements MigrationInterface {

  public async up(queryRunner: QueryRunner): Promise<void> {
    const statement = `CREATE TABLE products
                       (
                         id         SERIAL PRIMARY KEY,
                         sku        VARCHAR(50)    NOT NULL UNIQUE,
                         name       VARCHAR(255)   NOT NULL,
                         brand      VARCHAR(100)   NOT NULL,
                         model      VARCHAR(100)   NOT NULL,
                         category   VARCHAR(100)   NOT NULL,
                         color      VARCHAR(50)    NOT NULL,
                         price      NUMERIC(10, 2) NOT NULL CHECK (price >= 0),
                         currency   VARCHAR(10)     NOT NULL,
                         stock      INTEGER        NOT NULL  DEFAULT 0 CHECK (stock >= 0),
                         created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
                         updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
                         state SMALLINT DEFAULT 1
                       );

    CREATE INDEX idx_products_sku ON products (sku);
    CREATE INDEX idx_products_brand ON products (brand);
    CREATE INDEX idx_products_category ON products (category);
    CREATE INDEX idx_products_price ON products (price);
    CREATE INDEX idx_products_stock ON products (stock);

    CREATE INDEX idx_products_brand_model ON products (brand, model);

    CREATE
    OR REPLACE FUNCTION update_updated_at_column()
          RETURNS TRIGGER AS $$
    BEGIN
              NEW.updated_at
    = CURRENT_TIMESTAMP;
    RETURN NEW;
    END;
          $$
    language 'plpgsql';

    CREATE TRIGGER update_products_updated_at
      BEFORE UPDATE
      ON products
      FOR EACH ROW
      EXECUTE FUNCTION update_updated_at_column();`;

    await queryRunner.query(statement);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    const statement = `
      DROP TRIGGER IF EXISTS update_products_updated_at ON products;
      
      DROP FUNCTION IF EXISTS update_updated_at_column();
      
      DROP INDEX IF EXISTS idx_products_brand_model;
      DROP INDEX IF EXISTS idx_products_stock;
      DROP INDEX IF EXISTS idx_products_price;
      DROP INDEX IF EXISTS idx_products_category;
      DROP INDEX IF EXISTS idx_products_brand;
      DROP INDEX IF EXISTS idx_products_sku;
      
      DROP TABLE IF EXISTS products;
      
      DROP SEQUENCE IF EXISTS products_id_seq;`;
    await queryRunner.query(statement);
  }
}
