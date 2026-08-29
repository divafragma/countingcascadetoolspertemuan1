export type DifficultyLevel = 'Mudah' | 'Sedang' | 'Tantangan';
export type CaseStatus = 'Active' | 'Draft' | 'Archived';
export type InfoBlockType = 'REVEAL' | 'HIGHLIGHT' | 'SEQUENCE' | 'RELATION' | 'CATEGORY' | 'TEXT_INSPECTION';
export type ExplorationLayerType = 'CONTEXT' | 'OBJECTS' | 'CHOICES' | 'CONDITIONS' | 'STRUCTURE';

export interface InformationBlock {
  id: string;
  label: string; // e.g. "Konteks Kasus", "Jumlah Calon", "Kondisi Khusus"
  value: string; // e.g. "3 calon ketua, 2 calon sekretaris, 2 calon bendahara"
  description?: string;
  order: number;
  type: InfoBlockType;
  highlightText?: string; // Specific substring in case text to highlight
}

export interface ExplorationBlock {
  id: string;
  type: ExplorationLayerType;
  title: string;
  content: string;
  relatedInformation?: string[]; // IDs of related InformationBlocks
  order: number;
}

export interface RelationNode {
  id: string;
  label: string;
  type?: 'root' | 'category' | 'item' | 'condition';
  children?: RelationNode[];
}

export interface RelationData {
  title?: string;
  type: 'tree' | 'sequence' | 'slots';
  nodes: RelationNode[];
  notes?: string;
}

export interface CaseData {
  caseId: string; // e.g. "CC-DEMO-01", "CC-017"
  title: string;
  text: string; // EXACT teacher text verbatim
  options?: string[]; // Optional multiple choice options if included by teacher
  answerKey?: string; // TEACHER ONLY - STRICTLY PROTECTED from student mode
  topic: string;
  subtopic: string;
  difficulty: DifficultyLevel;
  status: CaseStatus;
  informationBlocks: InformationBlock[];
  explorationBlocks: ExplorationBlock[];
  relationData?: RelationData;
  usageCount?: number;
  createdAt?: string;
  updatedAt?: string;
}

export interface GroupMember {
  name: string;
  attendanceNumber: string;
}

export interface GroupData {
  groupId: string;
  groupCode: string; // e.g. "A", "B", "KELOMPOK-1"
  groupName: string; // e.g. "Kelompok A"
  members?: GroupMember[];
  caseHistory: string[]; // List of case IDs previously assigned
  currentCaseId?: string;
  joinedAt?: string;
}

export interface SessionData {
  sessionId: string;
  sessionCode: string; // e.g. "CASCADE-2026", "KLS-XII-MIPA1"
  sessionName: string; // e.g. "Matematika Kelas XII - Kaidah Pencacahan"
  groupIds: string[];
  activeCasePool: string[]; // List of case IDs available for this session
  assignmentRules: {
    allowRepeatAcrossGroups: boolean; // default true (cases can be given to different groups)
    allowRepeatWithinSameGroup: boolean; // default false (no duplicate for same group if others available)
  };
  isActive: boolean;
  createdAt: string;
}

export type AppMode = 'student' | 'teacher';

export type StudentStep = 'ENTRY' | 'READY' | 'REVEAL_CARD' | 'EXPLORING' | 'EXPLORED';
