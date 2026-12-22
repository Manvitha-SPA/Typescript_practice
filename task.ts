interface Task {
  title: string;
  completed: boolean;
  priority: number;
}

const task: Task = { title: "hello", completed: false, priority: 1 };
console.log("task title", task.title);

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
  // if (response.status === "success") {
  if ("tasks" in response) {
    console.log("ress", JSON.stringify(response.tasks));
  } else {
    console.log("res msg", JSON.stringify(response.message));
  }
}
