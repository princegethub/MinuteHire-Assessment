import { ContextRole, ConversationEntity } from '../types/index.js';

export interface CreateConversationInput {
  id?: string;
  userId: string;
  title: string;
  contextRole: ContextRole;
}

export interface IConversationRepository {
  findById(id: string): Promise<ConversationEntity | null>;
  create(input: CreateConversationInput): Promise<ConversationEntity>;
}
