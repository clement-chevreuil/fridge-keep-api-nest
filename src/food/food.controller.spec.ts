import { Test, TestingModule } from '@nestjs/testing';
import { FoodController } from './food.controller';
import { FoodService } from './food.service';
import { FoodUnit } from './enum/unit.enum';

describe('FoodController', () => {
  let controller: FoodController;
  let mockFoodService: any;

  beforeEach(async () => {
    // Mock du service
    mockFoodService = {
      findAll: jest.fn(),
      findOne: jest.fn(),
      create: jest.fn(),
      update: jest.fn(),
      delete: jest.fn(),
    };

    const module: TestingModule = await Test.createTestingModule({
      controllers: [FoodController],
      providers: [
        {
          provide: FoodService,
          useValue: mockFoodService,
        },
      ],
    }).compile();

    controller = module.get<FoodController>(FoodController);
  });

  describe('findAll', () => {
    it('should return array of foods', async () => {
      const mockFoods = [
        {
          id: 1,
          name: 'Apple',
          quantity: 5,
          unit: FoodUnit.KILOGRAM,
          peremption: new Date(),
        },
        {
          id: 2,
          name: 'Banana',
          quantity: 10,
          unit: FoodUnit.PIECE,
          peremption: new Date(),
        },
      ];
      mockFoodService.findAll.mockResolvedValue(mockFoods);

      const result = await controller.findAll();

      expect(result).toEqual(mockFoods);
      expect(mockFoodService.findAll).toHaveBeenCalled();
    });
  });

  describe('findOne', () => {
    it('should return a single food', async () => {
      const mockFood = {
        id: 1,
        name: 'Apple',
        quantity: 5,
        unit: FoodUnit.KILOGRAM,
        peremption: new Date(),
      };
      mockFoodService.findOne.mockResolvedValue(mockFood);

      const result = await controller.findOne('1');

      expect(result).toEqual(mockFood);
      expect(mockFoodService.findOne).toHaveBeenCalledWith(1);
    });
  });

  describe('create', () => {
    it('should create a food', async () => {
      const createFoodDto = {
        name: 'Apple',
        quantity: 5,
        unit: FoodUnit.KILOGRAM,
        peremption: '2025-12-31',
      };
      const mockFood = { id: 1, ...createFoodDto };
      mockFoodService.create.mockResolvedValue(mockFood);

      const result = await controller.create(createFoodDto);

      expect(result).toEqual(mockFood);
      expect(mockFoodService.create).toHaveBeenCalledWith(createFoodDto);
    });
  });

  describe('update', () => {
    it('should update a food', async () => {
      const updateFoodDto = { name: 'Orange', quantity: 3 };
      const mockFood = {
        id: 1,
        name: 'Orange',
        quantity: 3,
        unit: FoodUnit.KILOGRAM,
        peremption: new Date(),
      };
      mockFoodService.update.mockResolvedValue(mockFood);

      const result = await controller.update('1', updateFoodDto);

      expect(result).toEqual(mockFood);
      expect(mockFoodService.update).toHaveBeenCalledWith(1, updateFoodDto);
    });
  });

  describe('delete', () => {
    it('should delete a food', async () => {
      mockFoodService.delete.mockResolvedValue(undefined);

      await controller.delete('1');

      expect(mockFoodService.delete).toHaveBeenCalledWith(1);
    });
  });
});
