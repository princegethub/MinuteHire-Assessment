import { Conversation as PrismaConversation, PrismaClient } from '@prisma/client';
import crypto from 'crypto';
import {
  CreateConversationInput,
  IConversationRepository,
} from '../../domain/interfaces/IConversationRepository.js';
import { ContextRole, ConversationEntity } from '../../domain/types/index.js';

export class PrismaConversationRepository implements IConversationRepository {
  constructor(private readonly prisma: PrismaClient) {}

  private toDomain(record: PrismaConversation): ConversationEntity {
    return {
      id: record.id,
      userId: record.userId,
      title: record.title,
      contextRole: record.contextRole as ContextRole,
      createdAt: record.createdAt,
      updatedAt: record.updatedAt,
    };
  }

  async findById(id: string): Promise<ConversationEntity | null> {
    const record = await this.prisma.conversation.findUnique({ where: { id } });
    return record ? this.toDomain(record) : null;
  }

  async create(input: CreateConversationInput): Promise<ConversationEntity> {
    const record = await this.prisma.conversation.create({
      data: {
        id: input.id ?? `conv_${crypto.randomUUID()}`,
        userId: input.userId,
        title: input.title,
        contextRole: input.contextRole,
      },
    });
    return this.toDomain(record);
  }
}
