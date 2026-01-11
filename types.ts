
export enum AgentType {
  ARCHITECT = 'ARCHITECT',
  BUILDER = 'BUILDER',
  JANITOR = 'JANITOR',
  DOCUMENTER = 'DOCUMENTER'
}

export enum GSDPhase {
  DATA_COLLECTION = 'PHASE 1: DATA COLLECTION',
  CONTENT_OPTIMIZATION = 'PHASE 2: CONTENT OPTIMIZATION',
  QUANTIFYING_RESULTS = 'PHASE 3: QUANTIFYING RESULTS',
  GRADING_ACTIONABLE = 'PHASE 4: GRADING & ACTIONABLE'
}

export interface Task {
  id: string;
  title: string;
  description: string;
  status: 'pending' | 'in-progress' | 'completed';
  agentType: AgentType;
  phase: GSDPhase;
  progress: number;
}

export interface Commit {
  id: string;
  hash: string;
  message: string;
  author: AgentType;
  timestamp: Date;
}

export interface LogEntry {
  id: string;
  timestamp: Date;
  sender: AgentType | 'SYSTEM';
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
}

export interface ProjectState {
  id: string;
  name: string;
  goal: string;
  activePhase: GSDPhase;
  tasks: Task[];
  commits: Commit[];
  logs: LogEntry[];
  contextOptimized: boolean;
}
