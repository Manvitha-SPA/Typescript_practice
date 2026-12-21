interface Task {
  title: string;
  completed: boolean;
  priority: number;
}

const task: Task = { title: "hello", completed: false, priority: 1 };
console.log("task title", task.title);
