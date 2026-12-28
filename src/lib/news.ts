// Headlines are fetched by scripts/fetch_news.py before each build and baked
// into the HTML, so the page never depends on a client-side request.
import raw from '../data/news.json';

export type Topic = 'ai' | 'tech' | 'aws' | 'business';

export type NewsItem = {
  title: string;
  url: string;
  source: string;
  category: 'hn' | 'engineering' | 'press';
  published: string | null;
  discuss?: string;
  points?: number;
  comments?: number;
  topic: Topic;
};

// Topics shown as tags and filters on the News page. Edit the keyword lists to
// tune them. First match wins in this order: AWS, AI, Business, then Tech.
export const TOPIC_LABEL: Record<Topic, string> = { ai: 'AI', tech: 'Tech', aws: 'AWS', business: 'Business' };
export const TOPIC_ORDER: Topic[] = ['ai', 'tech', 'aws', 'business'];

const RULES: [Topic, RegExp][] = [
  ['aws', /\b(aws|amazon web services|re:invent|dynamodb|aurora|redshift|lambda|ec2|s3|bedrock|cloudformation|fargate)\b/i],
  ['ai', /\b(ai|a\.i\.|llms?|gpt[-\w]*|chatgpt|claude|anthropic|openai|gemini|deepmind|copilot|machine learning|neural|inference|agents?|agentic|genai|generative|transformers?|diffusion|deepseek|mistral|llama|models?)\b/i],
  ['business', /\b(startups?|funding|raises?|raised|ipo|acquires?|acquisition|merger|layoffs?|revenue|earnings|profits?|valuation|investors?|venture|ceo|stocks?|shares|markets?|tariffs?|antitrust|lawsuit|sues?|regulators?|billion|million|pricing|deal|economy|export)\b/i],
];

// Topic for a source's posts when no keyword matches.
const SOURCE_DEFAULT: Record<string, Topic> = { Stripe: 'business' };

export function topicOf(title: string, source: string): Topic {
  if (source === 'AWS') return 'aws';
  for (const [topic, re] of RULES) if (re.test(title)) return topic;
  return SOURCE_DEFAULT[source] ?? 'tech';
}

const isHttp = (u?: string) => !!u && /^https?:\/\//.test(u);

export function allNews(): NewsItem[] {
  const seen = new Set<string>();
  return ((raw as { items: Omit<NewsItem, 'topic'>[] }).items ?? [])
    .filter((it) => it.title && isHttp(it.url) && !seen.has(it.url) && !!seen.add(it.url))
    .map((it) => ({ ...it, topic: topicOf(it.title, it.source) }))
    .sort((a, b) => (b.published ?? '').localeCompare(a.published ?? ''));
}

/** Newest items, at most `perSource` from any one source so a busy feed can't fill the list. */
export function latestNews(limit: number, perSource = 2): NewsItem[] {
  const count: Record<string, number> = {};
  const out: NewsItem[] = [];
  for (const it of allNews()) {
    count[it.source] = (count[it.source] ?? 0) + 1;
    if (count[it.source] > perSource) continue;
    out.push(it);
    if (out.length === limit) break;
  }
  return out;
}

export const newsUpdated = (raw as { updated?: string }).updated ?? null;

export const fmtDate = (iso: string | null) =>
  iso ? new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', timeZone: 'UTC' }) : '';

export const host = (u: string) => {
  try { return new URL(u).hostname.replace(/^www\./, ''); } catch { return ''; }
};
