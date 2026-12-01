import { Prisma, PrismaClient } from '@prisma/client';
import crypto from 'crypto';
import {
  ActivityLogFilter,
  ActivityStats,
  CreateActivityLogInput,
  IActivityLogRepository,
  PaginatedActivityLogs,
} from '../../domain/interfaces/IActivityLogRepository.js';
import { ActivityLogDTO, InputType, LogStatus, UserRole } from '../../domain/types/index.js';

type ActivityLogWithUser = Prisma.ActivityLogGetPayload<{
  include: {
    user: {
      select: {
        name: true;
        email: true;
      };
    };
  };
}>;

export class PrismaActivityLogRepository implements IActivityLogRepository {
  constructor(private readonly prisma: PrismaClient) {}

  private toDTO(record: ActivityLogWithUser): ActivityLogDTO {
    return {
      id: record.id,
      user_id: record.userId,
      user_name: record.user?.name,
      user_email: record.user?.email,
      conversation_id: record.conversationId,
      role: record.role as UserRole,
      input_type: record.inputType as InputType,
      request_prompt: record.requestPrompt,
      response_text: record.responseText,
      status: record.status as LogStatus,
      metadata: record.metadata,
      timestamp: record.timestamp.toISOString(),
    };
  }

  async create(input: CreateActivityLogInput): Promise<ActivityLogDTO> {
    const record = await this.prisma.activityLog.create({
      data: {
        id: `log_${crypto.randomUUID()}`,
        userId: input.userId,
        conversationId: input.conversationId ?? null,
        role: input.role,
        inputType: input.inputType,
        requestPrompt: input.requestPrompt,
        responseText: input.responseText,
        status: input.status ?? 'SUCCESS',
        metadata: input.metadata ? JSON.stringify(input.metadata) : null,
      },
      include: {
        user: {
          select: {
            name: true,
            email: true,
          },
        },
      },
    });

    return this.toDTO(record);
  }

  async findMany(filter: ActivityLogFilter): Promise<PaginatedActivityLogs> {
    const where: Prisma.ActivityLogWhereInput = {
      ...(filter.role ? { role: filter.role } : {}),
      ...(filter.userId ? { userId: filter.userId } : {}),
      ...(filter.conversationId ? { conversationId: filter.conversationId } : {}),
      ...(filter.inputType ? { inputType: filter.inputType } : {}),
      ...(filter.search
        ? {
            OR: [
              { requestPrompt: { contains: filter.search, mode: 'insensitive' } },
              { responseText: { contains: filter.search, mode: 'insensitive' } },
              { user: { name: { contains: filter.search, mode: 'insensitive' } } },
              { user: { email: { contains: filter.search, mode: 'insensitive' } } },
            ],
          }
        : {}),
    };

    const [rows, total] = await this.prisma.$transaction([
      this.prisma.activityLog.findMany({
        where,
        include: {
          user: {
            select: {
              name: true,
              email: true,
            },
          },
        },
        orderBy: { timestamp: 'desc' },
        take: filter.limit,
        skip: filter.offset,
      }),
      this.prisma.activityLog.count({ where }),
    ]);

    const logs = rows.map((row) => this.toDTO(row));

    return {
      logs,
      pagination: {
        total,
        limit: filter.limit,
        offset: filter.offset,
        hasMore: filter.offset + logs.length < total,
      },
    };
  }

  async getStats(): Promise<ActivityStats> {
    const [
      totalInteractions,
      totalStudents,
      totalTeachers,
      voiceInteractions,
      textInteractions,
    ] = await this.prisma.$transaction([
      this.prisma.activityLog.count(),
      this.prisma.user.count({ where: { role: { name: 'STUDENT' } } }),
      this.prisma.user.count({ where: { role: { name: 'TEACHER' } } }),
      this.prisma.activityLog.count({ where: { inputType: 'VOICE' } }),
      this.prisma.activityLog.count({ where: { inputType: 'TEXT' } }),
    ]);

    return {
      totalInteractions,
      totalStudents,
      totalTeachers,
      voiceInteractions,
      textInteractions,
    };
  }
}
