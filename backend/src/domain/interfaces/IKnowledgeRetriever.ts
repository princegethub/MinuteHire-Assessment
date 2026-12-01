import { ContextRole } from '../types/index.js';

export interface KnowledgeDocument {
  id: string;
  title: string;
  roleScope: ContextRole | 'ALL';
  tags: string[];
  studentContent: string;
  teacherContent: string;
}

export interface RetrievedChunk {
  id: string;
  title: string;
  content: string;
  score: number;
}

export interface IKnowledgeRetriever {
  retrieve(query: string, contextRole: ContextRole, topK?: number): RetrievedChunk[];
}

