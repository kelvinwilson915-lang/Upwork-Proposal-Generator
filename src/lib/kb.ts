import type { KnowledgeBaseEntry } from '@/lib/types';
import kb from '../../data/knowledge_base.json';

// In a real application, this could be a more sophisticated search
// like semantic search over a vector DB. For this example, we're just
// loading the whole file to use as examples.
export function getKnowledgeBase(): KnowledgeBaseEntry[] {
  return kb.entries;
}

export function getKnowledgeBaseEntry(id: string): KnowledgeBaseEntry | undefined {
    return kb.entries.find(entry => entry.id === id);
}
