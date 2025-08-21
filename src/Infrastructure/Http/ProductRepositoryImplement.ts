import { BaseHttp } from './BaseHttp';
import { ProductRawRepository } from '../../Core/Repositories/ProductRawRepository';
import { RawProduct, RawProductModel } from '../../Core/Entities/RawProduct';

export class ProductRepositoryImplement
  extends BaseHttp
  implements ProductRawRepository
{
  basePath: string = 'https://cdn.contentful.com';

  constructor() {
    super();
  }

  getAll(): Promise<RawProduct> {
    const {
      CONTENTFUL_SPACE_ID,
      CONTENTFUL_ACCESS_TOKEN,
      CONTENTFUL_ENVIRONMENT,
      CONTENTFUL_CONTENT_TYPE,
    } = process.env;
    if (
      CONTENTFUL_SPACE_ID &&
      CONTENTFUL_ACCESS_TOKEN &&
      CONTENTFUL_ENVIRONMENT &&
      CONTENTFUL_CONTENT_TYPE
    ) {
      const path =
        '/spaces/{space_id}/environments/{environment_id}/entries?access_token={access_token}&content_type={content_type}'
          .replace('{space_id}', CONTENTFUL_SPACE_ID)
          .replace('{environment_id}', CONTENTFUL_ENVIRONMENT)
          .replace('{access_token}', CONTENTFUL_ACCESS_TOKEN)
          .replace('{content_type}', CONTENTFUL_CONTENT_TYPE);

      return this.get<RawProductModel>(path).then((result: RawProductModel) =>
        RawProduct.BuildEntity(result),
      );
    }
    throw new Error('Error getting environment variables');
  }
}
