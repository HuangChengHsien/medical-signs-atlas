export type SignCategory =
  | "neurodevelopment"
  | "neurological-exam"
  | "pediatrics"
  | "metabolic-electrolyte"
  | "movement-disorders"
  | "ophthalmology-brainstem"
  | "neurocutaneous-cranial"
  | "neuroimaging"
  | "sleep-paroxysmal";

export interface CategoryMeta {
  id: SignCategory;
  labelZh: string;
  labelEn: string;
  description: string;
}

export interface ConditionRef {
  name: string;
  zhName?: string;
  aliases?: string[];
}

export interface VideoClip {
  id: string;
  youtubeId: string;
  title: string;
  startSeconds?: number;
  endSeconds?: number;
  note?: string;
  channel?: string;
  isCustom?: boolean;
}

export interface OfficialReference {
  source: "ILAE" | "Neurology" | "AASM" | "PubMed";
  label: string;
  url: string;
  note?: string;
}

/** Third-party image post shown through the platform's official embed (never re-hosted). */
export interface ExternalFigure {
  id: string;
  platform: "instagram";
  postId: string;
  author: string;
  caption: string;
}

export interface SignEntry {
  id: string;
  name: string;
  zhName: string;
  aliases: string[];
  conditions: ConditionRef[];
  categories: SignCategory[];
  elicitation: string;
  positiveFinding: string;
  clinicalPearl: string;
  youtubeSearchQuery: string;
  videos: VideoClip[];
  officialReferences?: OfficialReference[];
  externalFigures?: ExternalFigure[];
  isCustom?: boolean;
}

export interface YouTubeSearchResult {
  youtubeId: string;
  title: string;
  channelTitle: string;
  thumbnailUrl: string;
  publishedAt: string;
  description: string;
}

export interface SearchMatch {
  sign: SignEntry;
  score: number;
  matchReasons: string[];
}
