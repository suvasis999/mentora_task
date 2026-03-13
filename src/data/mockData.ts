export const users = [
  { id: 101, name: "Suvasis Samantaray", email: "suvasis@parent.com", password: "1234", role: "parent" },
  { id: 102, name: "Suvakanta Samantaray", email: "suvakanta@student.com", password: "1234", role: "student" },
  { id: 103, name: "Suvendu Samantaray", email: "suvendu@mentor.com", password: "1234", role: "mentor" },
];
 
export const studentsByParent = [
  { id: 201, name: "Rakesh", age: 11 },
  { id: 202, name: "Ramesh", age: 9 },
];

export const lessons = [
  { id: 301, title: "Mathematics" },
  { id: 302, title: "Fundamentals of Physics" },
  { id: 303, title: "English Literature Basics" },
];

export const sessions = [
  { id: 401, lessonId: 301, topic: "Number Patterns", date: "March 14", summary: "Learn about arithmetic and geometric patterns." },
  { id: 402, lessonId: 301, topic: "Fractions and Decimals", date: "March 17", summary: "Introduction to fractions and decimals in problem solving." },
  { id: 403, lessonId: 302, topic: "Newton's Laws", date: "March 19", summary: "Understanding basic mechanics and motion." },
];