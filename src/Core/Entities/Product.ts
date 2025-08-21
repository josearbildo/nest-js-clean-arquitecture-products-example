export class ProductModel {
  id: number;
  sku: string;
  name: string;
  brand: string;
  model: string;
  category: string;
  color: string;
  price: number;
  currency: string;
  stock: number;
  createdAt: Date;
  updatedAt: Date;
  state: number;
}

export class Product {
  private readonly _id: number;
  private readonly _sku: string;
  private readonly _name: string;
  private readonly _brand: string;
  private readonly _model: string;
  private readonly _category: string;
  private readonly _color: string;
  private readonly _price: number;
  private readonly _currency: string;
  private readonly _stock: number;
  private readonly _createdAt: Date;
  private readonly _updatedAt: Date;
  private readonly _state: number;

  constructor(model: ProductModel) {
    this._id = model.id;
    this._sku = model.sku;
    this._name = model.name;
    this._brand = model.brand;
    this._model = model.model;
    this._category = model.category;
    this._color = model.color;
    this._price = model.price;
    this._currency = model.currency;
    this._stock = model.stock;
    this._createdAt = model.createdAt;
    this._updatedAt = model.updatedAt;
    this._state = model.state;
  }

  get id(): number {
    return this._id;
  }

  get sku(): string {
    return this._sku;
  }

  get name(): string {
    return this._name;
  }

  get brand(): string {
    return this._brand;
  }

  get model(): string {
    return this._model;
  }

  get category(): string {
    return this._category;
  }

  get color(): string {
    return this._color;
  }

  get price(): number {
    return this._price;
  }

  get currency(): string {
    return this._currency;
  }

  get stock(): number {
    return this._stock;
  }

  get createdAt(): Date {
    return this._createdAt;
  }

  get updatedAt(): Date {
    return this._updatedAt;
  }


  ToModel(): ProductModel {
    return {
      id: this._id,
      sku: this._sku,
      name: this._name,
      brand: this._brand,
      model: this._model,
      category: this._category,
      color: this._color,
      price: this._price,
      currency: this._currency,
      stock: this._stock,
      createdAt: this._createdAt,
      updatedAt: this._createdAt,
      state: this._state,
    };
  }

  public static BuildEntity(model: ProductModel): Product {
    return new Product(model);
  }
}
