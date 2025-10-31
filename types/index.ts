export type Repo = {
  id: number;
  name: string;
  description: string;
  language: string;
  updated_at: string;
  recent_pr_count: number;
  risk_score: number;
}


export type RepoData = {
  name?: string;
  description?: string;
  language?: string;
  created_at?: string;
  updated_at?: string;
}

export type PRData = {
  id: number;
  number: number;
  title: string;
  state: 'open' | 'closed' | 'merged';
  user: string;
  created_at: string;
  risk_score: number;
}

export type CommentData = {
  id: number;
  body: string;
  user: string;
  created_at: string;
}

type PRFileStatus = 'added' | 'removed' | 'modified';

export type PRFileData = {
  sha: string;
  filename: string;
  status: PRFileStatus;
  additions: number;
  deletions: number;
}

export type RiskDetail = {
  message: string;
}

export type RiskScoreData = {
  risk_score: number;
  details: RiskDetail[];
  recommendations: string[];
}

export type TrendData = {
  dateDisplay: string;
  activity: number;
  avgRisk: number;
}

export type TrendsData = {
  trends: TrendData[];
}

export type StatusChipColor = 'success' | 'error' | 'warning' | 'default'
export type StateChipColor = 'info' | 'secondary' | 'default'
export type RiskChipColor = 'error' | 'warning' | 'success'