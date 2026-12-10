/**
 * Illustrative RAG pipeline: ingest -> chunk -> embed -> retrieve -> answer.
 *
 * This is simplified, sanitized code for a case study. It is not production
 * code and contains no client or partner code.
 *
 * The important parts are the boundaries:
 * - chunking before embedding;
 * - a mandatory tenant filter on retrieval;
 * - returning sources together with the answer.
 */

export interface SourceDocument {
  id: string;
  tenantId: string;
  title: string;
  text: string;
}

export interface Chunk {
  id: string;
  tenantId: string;
  documentId: string;
  text: string;
  embedding: number[];
}

export interface RetrievedChunk {
  documentId: string;
  text: string;
  score: number;
}

export interface EmbeddingClient {
  embed(input: string[]): Promise<number[][]>;
}

export interface VectorStore {
  upsert(chunks: Chunk[]): Promise<void>;
  search(tenantId: string, vector: number[], limit: number): Promise<RetrievedChunk[]>;
}

export interface LlmClient {
  answer(question: string, context: RetrievedChunk[]): Promise<string>;
}

const CHUNK_SIZE = 1200;
const CHUNK_OVERLAP = 200;

/**
 * Split text into overlapping chunks. Overlap keeps a sentence that crosses
 * a boundary retrievable from both sides.
 */
export function chunkText(
  text: string,
  size = CHUNK_SIZE,
  overlap = CHUNK_OVERLAP,
): string[] {
  const clean = text.replace(/\s+/g, ' ').trim();
  if (!clean) return [];

  const chunks: string[] = [];
  for (let start = 0; start < clean.length; start += size - overlap) {
    chunks.push(clean.slice(start, start + size));
    if (start + size >= clean.length) break;
  }

  return chunks;
}

export async function ingestDocument(
  doc: SourceDocument,
  embeddings: EmbeddingClient,
  store: VectorStore,
): Promise<number> {
  const parts = chunkText(doc.text);
  if (parts.length === 0) return 0;

  const vectors = await embeddings.embed(parts);

  const chunks: Chunk[] = parts.map((text, index) => ({
    id: `${doc.id}:${index}`,
    tenantId: doc.tenantId,
    documentId: doc.id,
    text,
    embedding: vectors[index],
  }));

  await store.upsert(chunks);
  return chunks.length;
}

export async function answerQuestion(
  tenantId: string,
  question: string,
  embeddings: EmbeddingClient,
  store: VectorStore,
  llm: LlmClient,
): Promise<{ answer: string; sources: RetrievedChunk[] }> {
  const [queryVector] = await embeddings.embed([question]);

  // The tenant filter is mandatory. Retrieval without it would leak chunks
  // from another business into the prompt.
  const sources = await store.search(tenantId, queryVector, 5);

  const answer = await llm.answer(question, sources);

  // Returning sources lets the UI show citations and makes answers auditable.
  return { answer, sources };
}
