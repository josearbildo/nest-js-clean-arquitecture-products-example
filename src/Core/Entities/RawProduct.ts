import { Product } from './Product';

export interface MetadataModel {
  tags: string[];
  concepts: string[];
}

export interface SysLinkModel {
  type: string;
  linkType: string;
  id: string;
}

export interface SysSpaceModel {
  sys: SysLinkModel;
}

export interface SysEnvironmentModel {
  sys: { id: string; type: string; linkType?: string };
}

export interface SysContentTypeModel {
  sys: SysLinkModel;
}

export interface SysModel {
  space: SysSpaceModel;
  id: string;
  type: string;
  createdAt: string;
  updatedAt: string;
  environment: SysEnvironmentModel;
  publishedVersion: number;
  revision: number;
  contentType: SysContentTypeModel;
  locale: string;
}

export interface ProductFieldsModel {
  sku: string;
  name: string;
  brand: string;
  model: string;
  category: string;
  color: string;
  price: number;
  currency: string;
  stock: number;
}

export interface RawProductDetailModel {
  metadata: MetadataModel;
  sys: SysModel;
  fields: ProductFieldsModel;
}

export interface RawProductModel {
  sys: { type: string };
  total: number;
  skip: number;
  limit: number;
  items: RawProductDetailModel[];
}

export class Metadata {
  tags: string[];
  concepts: string[];

  constructor(metadata: MetadataModel) {
    this.tags = metadata.tags;
    this.concepts = metadata.concepts;
  }
}

export class SysLink {
  type: string;
  linkType: string;
  id: string;

  constructor(link: SysLinkModel) {
    this.type = link.type;
    this.linkType = link.linkType;
    this.id = link.id;
  }
}

export class SysSpace {
  sys: SysLink;

  constructor(space: SysSpaceModel) {
    this.sys = new SysLink(space.sys);
  }
}

export class SysEnvironment {
  sys: { id: string; type: string; linkType?: string };

  constructor(env: SysEnvironmentModel) {
    this.sys = { ...env.sys };
  }
}

export class SysContentType {
  sys: SysLink;

  constructor(ct: SysContentTypeModel) {
    this.sys = new SysLink(ct.sys);
  }
}

export class Sys {
  space: SysSpace;
  id: string;
  type: string;
  createdAt: string;
  updatedAt: string;
  environment: SysEnvironment;
  publishedVersion: number;
  revision: number;
  contentType: SysContentType;
  locale: string;

  constructor(sys: SysModel) {
    this.space = new SysSpace(sys.space);
    this.id = sys.id;
    this.type = sys.type;
    this.createdAt = sys.createdAt;
    this.updatedAt = sys.updatedAt;
    this.environment = new SysEnvironment(sys.environment);
    this.publishedVersion = sys.publishedVersion;
    this.revision = sys.revision;
    this.contentType = new SysContentType(sys.contentType);
    this.locale = sys.locale;
  }
}

export class ProductFields {
  sku: string;
  name: string;
  brand: string;
  model: string;
  category: string;
  color: string;
  price: number;
  currency: string;
  stock: number;

  constructor(fields: ProductFieldsModel) {
    this.sku = fields.sku;
    this.name = fields.name;
    this.brand = fields.brand;
    this.model = fields.model;
    this.category = fields.category;
    this.color = fields.color;
    this.price = fields.price;
    this.currency = fields.currency;
    this.stock = fields.stock;
  }
}

export class RawProductDetail {
  metadata: Metadata;
  sys: Sys;
  fields: ProductFields;
  product: Product;

  constructor(detail: RawProductDetailModel) {
    this.metadata = new Metadata(detail.metadata);
    this.sys = new Sys(detail.sys);
    this.fields = new ProductFields(detail.fields);
    this.product = Product.BuildEntity({
      id: 0,
      sku: this.fields.sku,
      name: this.fields.name,
      brand: this.fields.brand,
      model: this.fields.model,
      category: this.fields.category,
      color: this.fields.color,
      price: this.fields.price,
      currency: this.fields.sku,
      stock: this.fields.stock,
      createdAt: new Date(),
      updatedAt: new Date(),
      state: 1,
    });
  }
}

export class RawProduct {
  sys: { type: string };
  total: number;
  skip: number;
  limit: number;
  items: RawProductDetail[];

  constructor(model: RawProductModel) {
    this.sys = model.sys;
    this.total = model.total;
    this.skip = model.skip;
    this.limit = model.limit;
    this.items = model.items.map((item) => new RawProductDetail(item));
  }

  public static BuildEntity(model: RawProductModel): RawProduct {
    return new RawProduct(model);
  }
}
