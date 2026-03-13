export interface User {
  id: number;
  name: string;
  email: string;
  password: string;
  role: "parent" | "student" | "mentor";
}

export interface Student {
  id: number;
  name: string;
  age: number;
}

export interface Lesson {
  id: number;
  title: string;
}

export interface Session {
  id: number;
  lessonId: number;
  topic: string;
  date: string;
  summary: string;
}