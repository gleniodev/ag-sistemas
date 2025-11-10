import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ConflictException, NotFoundException } from '@nestjs/common';
import { IntentionsService } from '../../src/modules/intentions/intentions.service';
import { Intention, IntentionStatus } from '../../src/modules/intentions/entities/intention.entity';
import { Invitation } from '../../src/modules/intentions/entities/invitation.entity';

describe('IntentionsService', () => {
  let service: IntentionsService;
  let intentionsRepository: Repository<Intention>;
  let invitationsRepository: Repository<Invitation>;

  const mockIntentionsRepository = {
    create: jest.fn(),
    save: jest.fn(),
    findOne: jest.fn(),
    find: jest.fn(),
  };

  const mockInvitationsRepository = {
    create: jest.fn(),
    save: jest.fn(),
    findOne: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        IntentionsService,
        {
          provide: getRepositoryToken(Intention),
          useValue: mockIntentionsRepository,
        },
        {
          provide: getRepositoryToken(Invitation),
          useValue: mockInvitationsRepository,
        },
      ],
    }).compile();

    service = module.get<IntentionsService>(IntentionsService);
    intentionsRepository = module.get<Repository<Intention>>(getRepositoryToken(Intention));
    invitationsRepository = module.get<Repository<Invitation>>(getRepositoryToken(Invitation));
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('create', () => {
    it('should create a new intention successfully', async () => {
      const createDto = {
        name: 'John Doe',
        email: 'john@example.com',
        phone: '1234567890',
        company: 'Acme Inc',
      };

      const mockIntention = {
        id: '1',
        ...createDto,
        status: IntentionStatus.PENDING,
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      mockIntentionsRepository.findOne.mockResolvedValue(null);
      mockIntentionsRepository.create.mockReturnValue(mockIntention);
      mockIntentionsRepository.save.mockResolvedValue(mockIntention);

      const result = await service.create(createDto);

      expect(result).toEqual(mockIntention);
      expect(mockIntentionsRepository.findOne).toHaveBeenCalledWith({
        where: { email: createDto.email },
      });
      expect(mockIntentionsRepository.create).toHaveBeenCalledWith(createDto);
      expect(mockIntentionsRepository.save).toHaveBeenCalledWith(mockIntention);
    });

    it('should throw ConflictException if email already exists', async () => {
      const createDto = {
        name: 'John Doe',
        email: 'existing@example.com',
        phone: '1234567890',
        company: 'Acme Inc',
      };

      mockIntentionsRepository.findOne.mockResolvedValue({ id: '1', ...createDto });

      await expect(service.create(createDto)).rejects.toThrow(ConflictException);
    });
  });

  describe('findOne', () => {
    it('should return an intention if found', async () => {
      const mockIntention = {
        id: '1',
        name: 'John Doe',
        email: 'john@example.com',
        phone: '1234567890',
        company: 'Acme Inc',
        status: IntentionStatus.PENDING,
      };

      mockIntentionsRepository.findOne.mockResolvedValue(mockIntention);

      const result = await service.findOne('1');

      expect(result).toEqual(mockIntention);
      expect(mockIntentionsRepository.findOne).toHaveBeenCalledWith({
        where: { id: '1' },
      });
    });

    it('should throw NotFoundException if intention not found', async () => {
      mockIntentionsRepository.findOne.mockResolvedValue(null);

      await expect(service.findOne('999')).rejects.toThrow(NotFoundException);
    });
  });

  describe('approve', () => {
    it('should approve intention and create invitation', async () => {
      const mockIntention = {
        id: '1',
        name: 'John Doe',
        email: 'john@example.com',
        status: IntentionStatus.PENDING,
      };

      const mockInvitation = {
        id: '1',
        token: 'test-token',
        intentionId: '1',
        expiresAt: new Date(),
      };

      mockIntentionsRepository.findOne.mockResolvedValue(mockIntention);
      mockIntentionsRepository.save.mockResolvedValue({
        ...mockIntention,
        status: IntentionStatus.APPROVED,
      });
      mockInvitationsRepository.create.mockReturnValue(mockInvitation);
      mockInvitationsRepository.save.mockResolvedValue(mockInvitation);

      const result = await service.approve('1');

      expect(result.intention.status).toBe(IntentionStatus.APPROVED);
      expect(result.invitation).toBeDefined();
      expect(mockInvitationsRepository.create).toHaveBeenCalled();
    });
  });

  describe('findAll', () => {
    it('should return all intentions', async () => {
      const mockIntentions = [
        { id: '1', name: 'John Doe', status: IntentionStatus.PENDING },
        { id: '2', name: 'Jane Doe', status: IntentionStatus.APPROVED },
      ];

      mockIntentionsRepository.find.mockResolvedValue(mockIntentions);

      const result = await service.findAll();

      expect(result).toEqual(mockIntentions);
      expect(result).toHaveLength(2);
    });

    it('should filter intentions by status', async () => {
      const mockIntentions = [
        { id: '1', name: 'John Doe', status: IntentionStatus.PENDING },
      ];

      mockIntentionsRepository.find.mockResolvedValue(mockIntentions);

      const result = await service.findAll(IntentionStatus.PENDING);

      expect(result).toEqual(mockIntentions);
      expect(mockIntentionsRepository.find).toHaveBeenCalledWith({
        where: { status: IntentionStatus.PENDING },
        order: { createdAt: 'DESC' },
      });
    });
  });
});
