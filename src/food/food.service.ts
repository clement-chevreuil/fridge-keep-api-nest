import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Food } from './entities/food.entity';
import { CreateFoodDto } from './dto/create-food.dto';
import { UpdateFoodDto } from './dto/update-food.dto';
import { FOOD_ERRORS } from './food.errors';

@Injectable()
export class FoodService {
  constructor(
    @InjectRepository(Food)
    private readonly foodRepository: Repository<Food>,
  ) {}

  async findAll(): Promise<Food[]> {
    const foods = await this.foodRepository.find();
    return foods;
  }

  async findOne(id: number): Promise<Food> {
    const food = await this.foodRepository.findOneBy({ id });
    if (!food) {
      throw new NotFoundException(FOOD_ERRORS.NOT_FOUND);
    }
    return food;
  }

  async create(createFoodDto: CreateFoodDto): Promise<Food> {
    const food = new Food(createFoodDto);
    return await this.foodRepository.save(food);
  }

  async update(id: number, updateFoodDto: UpdateFoodDto): Promise<Food> {
    const food = await this.foodRepository.findOneBy({ id });
    if (!food) {
      throw new NotFoundException(FOOD_ERRORS.NOT_FOUND);
    }

    const { peremption, ...rest } = updateFoodDto;
    const updateData: Partial<Food> = {
      ...rest,
      ...(peremption && { peremption: new Date(peremption) }),
    };

    Object.assign(food, updateData);
    return await this.foodRepository.save(food);
  }

  async delete(id: number): Promise<void> {
    const result = await this.foodRepository.delete(id);
    if (result.affected === 0) {
      throw new NotFoundException(FOOD_ERRORS.NOT_FOUND);
    }
  }
}
