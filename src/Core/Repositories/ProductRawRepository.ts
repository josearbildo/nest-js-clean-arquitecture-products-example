import { RawProduct } from '../Entities/RawProduct';

export interface ProductRawRepository {
  getAll(): Promise<RawProduct>;
}
