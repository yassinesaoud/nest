import { Entity, ObjectIdColumn, Column } from 'typeorm';
import { ObjectId } from 'mongodb';

@Entity()
export class Vehicule {
  @ObjectIdColumn()
  _id: ObjectId;

  @Column()
  brand: string;

  @Column()
  model: string;

  @Column()
  year: number;

  @Column()
  pricePerDay: number;

  @Column()
  available: boolean;
}