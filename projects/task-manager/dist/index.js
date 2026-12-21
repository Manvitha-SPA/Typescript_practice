"use strict";
// // let message: string = "task is ready!";
// // console.log(message);
Object.defineProperty(exports, "__esModule", { value: true });
const task = { id: 1, title: "flow", completed: false, priority: 12 };
const alice = {
    id: 122,
    name: "qwerf",
    email: "ad@mail.com",
    role: "admin",
};
console.log("task", JSON.stringify(task));
console.log("alice", JSON.stringify(alice));
function handleRes(response) {
    if (response.status === "success") {
        console.log("ress", JSON.stringify(response.tasks));
    }
    else {
        console.log("res msg", JSON.stringify(response.message));
    }
}
// printApiRes();
//# sourceMappingURL=index.js.map