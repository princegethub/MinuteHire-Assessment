import {
  IKnowledgeRetriever,
  RetrievedChunk,
} from '../../../domain/interfaces/IKnowledgeRetriever.js';
import { ContextRole } from '../../../domain/types/index.js';
import { KNOWLEDGE_BASE } from './knowledgeBase.js';

const STOP_WORDS = new Set([
  'a', 'an', 'the', 'is', 'are', 'was', 'were', 'be', 'been', 'being',
  'in', 'on', 'at', 'to', 'for', 'of', 'with', 'by', 'from', 'about',
  'and', 'or', 'but', 'if', 'what', 'how', 'why', 'when', 'where', 'which',
  'can', 'could', 'would', 'should', 'do', 'does', 'did', 'me', 'my', 'your',
  'explain', 'give', 'generate', 'create', 'draft', 'suggest', 'tell', 'please',
]);

function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter((token) => token.length > 1 && !STOP_WORDS.has(token));
}

export class LocalKnowledgeRetriever implements IKnowledgeRetriever {
  retrieve(query: string, contextRole: ContextRole, topK = 2): RetrievedChunk[] {
    const queryTokens = tokenize(query);
    if (queryTokens.length === 0) {
      return [];
    }

    const queryLower = query.toLowerCase();

    const scored = KNOWLEDGE_BASE.map((doc) => {
      const content =
        contextRole === 'TEACHER' ? doc.teacherContent : doc.studentContent;
      const titleTokens = new Set(tokenize(doc.title));
      const bodyTokens = tokenize(content);
      const bodyFreq = new Map<string, number>();

      for (const tok of bodyTokens) {
        bodyFreq.set(tok, (bodyFreq.get(tok) ?? 0) + 1);
      }

      let score = 0;

      for (const q of queryTokens) {
        if (titleTokens.has(q)) score += 4;
        if (doc.tags.some((t) => t.includes(q) || q.includes(t))) score += 3.5;
        if (bodyFreq.has(q)) score += Math.min(3, bodyFreq.get(q)!) * 1.2;
      }

      for (const tag of doc.tags) {
        if (tag.includes(' ') && queryLower.includes(tag)) {
          score += 5;
        }
      }

      if (doc.roleScope === contextRole) {
        score += 1.5;
      } else if (doc.roleScope !== 'ALL' && doc.roleScope !== contextRole) {
        score *= 0.7;
      }

      return {
        id: doc.id,
        title: doc.title,
        content,
        score: Number(score.toFixed(2)),
      };
    });

    return scored
      .filter((item) => item.score >= 3.0)
      .sort((a, b) => b.score - a.score)
      .slice(0, topK);
  }
}

