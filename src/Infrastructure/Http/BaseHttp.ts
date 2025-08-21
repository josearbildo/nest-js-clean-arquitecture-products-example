export abstract class BaseHttp {
  protected readonly basePath: string = '';

  async get<T>(path: string): Promise<T> {
    const fullPath = `${this.basePath}${path}`;
    console.log(`Requesting ${fullPath}`);

    const response = await fetch(fullPath, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    }).then((response) => {
      console.log('Response of ${fullPath}`)', response);
      return response;
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    return response.json() as T;
  }
}
