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

interface ApiSucess {
  status: "success";
  tasks: Task[];
}
interface ApiError {
  status: "error";
  message: string;
}

type ApiRes = ApiSucess | ApiError; // discriminant unions

// type narrowing
function handleRes(response: ApiRes) {
  if (response.status === "success") {
    console.log("ress", JSON.stringify(response.tasks));
  } else {
    console.log("res msg", JSON.stringify(response.message));
  }
}

// printApiRes();
