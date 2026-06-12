export class CreateProductDto {
  title: string;
  description: string;
  category: string;
  price: number;
  height: number;
  width: number;
  depth: number;
  weight: number;
  materials: string[];
  images: string[];
  modelUrl: string;
}
