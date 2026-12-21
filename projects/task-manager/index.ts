// let message: string = "task is ready!";
// console.log(message);

// const task = {
//   title: "hello wrld",
//   completed: false,
//   priority: 1,
// };

// let title: string = "Sample title";
// let completed: boolean = false;
// let priority: number = 21;
// let asssignedTo: string | null = null;
// let isCompleted: boolean = true;
// isCompleted = false;

// let asssignedTo: string | null = null;

// // any datatype
// let wildcard: any = "hello";
// wildcard = 32;
// wildcard = false;
// wildcard = null;
// wildcard = { name: "john" };

// interface
interface Task {
  title: string;
  completed: boolean;
  priority: number;
}

const tasks: Task[] = [{ title: "finish!", completed: false, priority: 12 }];
const tags: string[] = ["urgent", "personal"];

const taskIds: (string | number)[] = ["task-1", 2, "task-3", 4, 12];
const pendingBadge: [string, number] = ["task-1", 2];
