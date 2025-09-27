export interface Participant {
  id: string;
  name: string;
  avatar: string;
  status: 'online' | 'away' | 'offline';
}

export interface Task {
  id: number;
  title: string;
  description: string;
  status: 'completed' | 'in-progress' | 'locked';
  leetcodeUrl?: string;
}

export interface Message {
  id: string;
  sender: string;
  avatar: string;
  text: string;
  timestamp: Date;
}

export interface StudyRoom {
  id: string;
  topic: string;
  participants: Participant[];
  tasks: Task[];
  messages: Message[];
  startTime: Date;
  progress: number;
}

export type TaskFilter = 'all' | 'in-progress' | 'completed';
