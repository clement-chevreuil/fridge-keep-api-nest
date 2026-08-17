import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { NotFoundException } from '@nestjs/common';
import { FoodService } from './food.service';
import { Food } from './entities/food.entity';
import { FoodUnit } from './enum/unit.enum';

interface MockRepository {
  find: jest.Mock;
  findOneByOrFail: jest.Mock;
  save: jest.Mock;
  delete: jest.Mock;
}

describe('FoodService', () => {
  let service: FoodService;
  let mockRepository: MockRepository;

  beforeEach(async () => {
    // Mock du repository TypeORM
    mockRepository = {
      find: jest.fn(),
      findOneByOrFail: jest.fn(),
      save: jest.fn(),
      delete: jest.fn(),
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        FoodService,
        {
          provide: getRepositoryToken(Food),
          useValue: mockRepository,
        },
      ],
    }).compile();

    service = module.get<FoodService>(FoodService);
  });

  describe('findAll', () => {
    it('should return an array of foods', async () => {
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
      mockRepository.find.mockResolvedValue(mockFoods);

      const result = await service.findAll();

      expect(result).toEqual(mockFoods);
      expect(mockRepository.find).toHaveBeenCalled();
    });

    it('should return empty array when no foods exist', async () => {
      mockRepository.find.mockResolvedValue([]);

      const result = await service.findAll();

      expect(result).toEqual([]);
    });
  });

  describe('findOne', () => {
    it('should return a food by id', async () => {
      const mockFood = {
        id: 1,
        name: 'Apple',
        quantity: 5,
        unit: FoodUnit.KILOGRAM,
        peremption: new Date(),
      };
      mockRepository.findOneByOrFail.mockResolvedValue(mockFood);

      const result = await service.findOne(1);

      expect(result).toEqual(mockFood);
      expect(mockRepository.findOneByOrFail).toHaveBeenCalledWith({ id: 1 });
    });

    it('should throw NotFoundException when food not found', async () => {
      mockRepository.findOneByOrFail.mockRejectedValue(
        new NotFoundException('Food not found'),
      );

      await expect(service.findOne(999)).rejects.toThrow(NotFoundException);
    });
  });

  describe('create', () => {
    it('should create and return a food', async () => {
      const createFoodDto = {
        name: 'Apple',
        quantity: 5,
        unit: FoodUnit.KILOGRAM,
        peremption: '2025-12-31',
      };
      const mockFood = { id: 1, ...createFoodDto };
      mockRepository.save.mockResolvedValue(mockFood);

      const result = await service.create(createFoodDto);

      expect(result).toEqual(mockFood);
      expect(mockRepository.save).toHaveBeenCalled();
    });
  });

  describe('update', () => {
    it('should update and return a food', async () => {
      const mockFood = {
        id: 1,
        name: 'Apple',
        quantity: 5,
        unit: FoodUnit.KILOGRAM,
        peremption: new Date('2025-12-31'),
      };
      const updateFoodDto = { name: 'Orange', quantity: 3 };
      const updatedFood = { ...mockFood, ...updateFoodDto };

      mockRepository.findOneByOrFail.mockResolvedValue(mockFood);
      mockRepository.save.mockResolvedValue(updatedFood);

      const result = await service.update(1, updateFoodDto);

      expect(result).toEqual(updatedFood);
      expect(mockRepository.save).toHaveBeenCalled();
    });

    it('should throw NotFoundException when updating non-existent food', async () => {
      mockRepository.findOneByOrFail.mockRejectedValue(
        new NotFoundException('Food not found'),
      );

      await expect(service.update(999, { name: 'Test' })).rejects.toThrow(
        NotFoundException,
      );
    });
  });

  describe('delete', () => {
    it('should delete a food', async () => {
      mockRepository.delete.mockResolvedValue({ affected: 1 });

      await service.delete(1);

      expect(mockRepository.delete).toHaveBeenCalledWith(1);
    });

    it('should throw NotFoundException when food not found', async () => {
      mockRepository.delete.mockResolvedValue({ affected: 0 });

      await expect(service.delete(999)).rejects.toThrow(NotFoundException);
    });
  });
});
