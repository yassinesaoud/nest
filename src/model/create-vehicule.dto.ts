import { IsBoolean, IsNotEmpty, IsNumber, Min } from 'class-validator';

export class CreateVehiculeDto {
  @IsNotEmpty()
  brand: string;

  @IsNotEmpty()
  model: string;

  @IsNumber()
  @Min(2000)
  year: number;

  @IsNumber()
  @Min(1)
  pricePerDay: number;

  @IsBoolean()
  available: boolean;
}
