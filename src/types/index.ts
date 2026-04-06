export interface User {
  id: string;
  name: string;
  email: string;
  role: 'teacher' | 'student';
  avatar?: string;
  phone?: string;
  bio?: string;
  subjects?: string[];
  createdAt: string;
}

export interface Teacher extends User {
  role: 'teacher';
  hourlyRate: number;
  totalStudents: number;
  totalLessons: number;
  rating: number;
  availability: Availability[];
}

export interface Student extends User {
  role: 'student';
  teacherId: string;
  totalLessons: number;
  balance: number;
  enrolledAt: string;
}

export interface Availability {
  dayOfWeek: number;
  startTime: string;
  endTime: string;
}

export interface Lesson {
  id: string;
  teacherId: string;
  studentId: string;
  studentName: string;
  subject: string;
  date: string;
  startTime: string;
  endTime: string;
  status: 'scheduled' | 'completed' | 'cancelled' | 'in-progress';
  price: number;
  notes?: string;
}

export interface TimeSlot {
  id: string;
  date: string;
  startTime: string;
  endTime: string;
  isAvailable: boolean;
  lessonId?: string;
}

export interface Transaction {
  id: string;
  teacherId: string;
  studentId: string;
  studentName: string;
  amount: number;
  type: 'payment' | 'refund';
  status: 'pending' | 'completed' | 'failed';
  description: string;
  date: string;
}

export interface Material {
  id: string;
  teacherId: string;
  title: string;
  description: string;
  type: 'pdf' | 'video' | 'document' | 'link';
  url: string;
  subject: string;
  createdAt: string;
  size?: string;
}

export interface Notification {
  id: string;
  userId: string;
  title: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
  read: boolean;
  createdAt: string;
}

export interface DashboardStats {
  totalStudents: number;
  totalLessons: number;
  completedLessons: number;
  upcomingLessons: number;
  monthlyEarnings: number;
  totalEarnings: number;
  averageRating: number;
  lessonsTrend: number;
  earningsTrend: number;
}

export interface FinancialSummary {
  totalEarnings: number;
  monthlyEarnings: number;
  pendingPayments: number;
  completedPayments: number;
  earningsByMonth: { month: string; amount: number }[];
  earningsBySubject: { subject: string; amount: number }[];
}
