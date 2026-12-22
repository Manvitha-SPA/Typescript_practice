// // let message: string = "task is ready!";
// // console.log(message);

// // const task = {
// //   title: "hello wrld",
// //   completed: false,
// //   priority: 1,
// // };

// // let title: string = "Sample title";
// // let completed: boolean = false;
// // let priority: number = 21;
// // let asssignedTo: string | null = null;
// // let isCompleted: boolean = true;
// // isCompleted = false;

// // let asssignedTo: string | null = null;

// // // any datatype
// // let wildcard: any = "hello";
// // wildcard = 32;
// // wildcard = false;
// // wildcard = null;
// // wildcard = { name: "john" };

// // interface
// interface Task {
//   title: string;
//   completed: boolean;
//   priority: number;
// }

// const tasks: Task[] = [{ title: "finish!", completed: false, priority: 12 }];
// const tags: string[] = ["urgent", "personal"];

// const taskIds: (string | number)[] = ["task-1", 2, "task-3", 4, 12];
// const pendingBadge: [string, number] = ["task-1", 2];

// interface Entity {
//   readonly id: number;
//   createdAt: string;
// }

// interface User extends Entity {
//   name: string;
//   email: string;
//   role: string;
// }

// const alice: User = {
//   name: "Alicee",
//   email: "alice@yopmail.com",
//   role: "user",
//   id: 1,
//   createdAt: "12-dec-26",
// };

// type TaskSummary = {
//   title: string;
//   completed: boolean;
// };

// type TaskWithOwner = Task & {
//   owner: User;
// };

// const ownerTask: TaskWithOwner = {
//   title: "Bob",
//   completed: false,
//   priority: 1,
//   owner: {
//     name: "Alicee",
//     email: "alice@yopmail.com",
//     role: "user",
//     id: 1,
//     createdAt: "12-dec-26",
//   },
// };

import type { Task, User } from "./task.model";

const task: Task = { id: 1, title: "flow", completed: false, priority: 12 };
const alice: User = {
  id: 122,
  name: "qwerf",
  email: "ad@mail.com",
  role: "admin",
};

console.log("task", JSON.stringify(task));
console.log("alice", JSON.stringify(alice));

function createTask(title: string, priority?: number): Task {
  return {
    id: 10,
    title: title,
    completed: false,
    priority: priority ?? 1,
  };
}

const myTask = createTask("fllow");
console.log("mytasdkss", JSON.stringify(myTask));

const toggleTask = (id: number): void => {
  console.log("toggle task", id);
};

toggleTask(1);
