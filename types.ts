
export interface User {
  id: string;
  email: string;
  password?: string;
  role: 'admin' | 'user';
  name: string;
  createdAt: string;
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
}

export type ProjectStatus = 'Inquiry' | 'Ongoing' | 'Completed';

export interface Project {
  id: string; // This will be the Project Id displayed (e.g., 123456)
  customerType: string;
  projectName: string;
  projectSize: string;
  projectAmount: string;
  pinCode: string;
  state: string;
  city: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  customerAddress: string;
  status: ProjectStatus;
  createdAt: string;
}
