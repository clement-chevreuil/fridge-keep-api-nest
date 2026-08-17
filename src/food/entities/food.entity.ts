import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';
import { CreateFoodDto } from '../dto/create-food.dto';
import { FoodUnit } from '../enum/unit.enum';

@Entity()
export class Food {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column()
  quantity: number;

  @Column({
    type: 'varchar',
    enum: FoodUnit,
    default: FoodUnit.KILOGRAM,
  })
  unit: FoodUnit;

  @Column()
  peremption: Date;

  constructor(createFoodDto?: CreateFoodDto) {
    if (createFoodDto) {
      this.name = createFoodDto.name;
      this.quantity = createFoodDto.quantity;
      this.unit = createFoodDto.unit;
      this.peremption = new Date(createFoodDto.peremption);
    }
  }
}
