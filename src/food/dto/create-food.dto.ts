import {
  IsString,
  IsDefined,
  IsNumber,
  IsEnum,
  MinLength,
  IsPositive,
  IsISO8601,
  IsNotEmpty,
} from 'class-validator';
import { FoodUnit } from '../enum/unit.enum';

export class CreateFoodDto {
  @IsString()
  @IsDefined()
  @IsNotEmpty({ message: "Le nom de l'aliment ne peut pas être vide" })
  @MinLength(1, { message: "Le nom de l'aliment est requis" })
  name: string;

  @IsNumber()
  @IsDefined()
  @IsPositive({ message: 'La quantité doit être supérieure à 0' })
  quantity: number;

  @IsEnum(FoodUnit)
  @IsDefined()
  unit: FoodUnit;

  @IsString()
  @IsDefined()
  @IsISO8601({ strict: false }, { message: "Date d'expiration invalide" })
  peremption: string;
}
