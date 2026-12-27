export interface ProductImage {
    url: string;
    public_id: string;
}
export interface Product {
    _id: string;
    name: string;
    price: number;
    image: ProductImage[];
    category: string;
    brand: string;
    status: boolean;
}
export interface Pagination {
  currentPage: number;
  totalPages: number;
  totalProducts: number;
  limit: number;
  hasNextPage: boolean;
  hasPrevPage: boolean;
}