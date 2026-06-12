import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type ProductDocument = Product & Document;

@Schema({ timestamps: true })
export class Product {
  @Prop({ required: true })
  title: string;

  @Prop({ required: true })
  description: string;

  @Prop({ required: true })
  category: string;

  @Prop({ required: true, min: 0 })
  price: number;

  @Prop({ type: { height: Number, width: Number, depth: Number }, required: true })
  dimensions: {
    height: number;
    width: number;
    depth: number;
  };

  @Prop({ required: true })
  weight: number;

  @Prop({ type: [String], required: true })
  materials: string[];

  @Prop({ type: [String], required: true })
  images: string[];

  @Prop({ required: true })
  modelUrl: string;
}

export const ProductSchema = SchemaFactory.createForClass(Product);
