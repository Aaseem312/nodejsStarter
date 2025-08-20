export interface CategoryBanner {
  category_id: number;
  heading: string;
  body: string;
  image: string;
  topBrands?: Brand[];
}

export interface Brand {
  brand_id: number;
  category_id: number;
  name: string;
  image: string;
}