export interface IProduct {
  id: number;
  title: string;
  thumbnail: string;
  price: string;
  images: string[],
  description: string
}

export interface IResponseProduct {
  limit: number;
  skip: number;
  total: number;
  products: IProduct[];
}
