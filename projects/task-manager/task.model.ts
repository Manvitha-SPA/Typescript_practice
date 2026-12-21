type TaskStatus = "todo" | "in progress" | "done";

export interface Task {
  readonly id: number;
  title: string;
  completed: boolean;
  priority: number;
  dueDate?: string;
  //   status?: "todo" | "in progress" | "completed"; // literal types implememntation but this shld b repeated , alternative is as below
  status?: TaskStatus;
}

export interface User {
  readonly id: number;
  name: string;
  email: string;
  role: string;
}
