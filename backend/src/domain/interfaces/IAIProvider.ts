import { RetrievedChunk } from './IKnowledgeRetriever.js';
import { ContextRole } from '../types/index.js';

export interface ChatHistoryTurn {
  role: 'user' | 'model';
  text: string;
}

export interface AIGenerateRequest {
  prompt: string;
  contextRole: ContextRole;
  systemInstruction: string;
  history?: ChatHistoryTurn[];
  retrievedContext?: RetrievedChunk[];
}

export interface AIGenerateResponse {
  response: string;
  model: string;
  latencyMs: number;
  ragSources?: string[];
}

export interface IAIProvider {
  readonly name: string;
  isAvailable(): boolean;
  generate(request: AIGenerateRequest): Promise<AIGenerateResponse>;
}
