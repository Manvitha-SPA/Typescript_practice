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
function createTask(title) {
    return {
        id: 10,
        title: title,
        completed: false,
        priority: 1,
    };
}
const myTask = createTask("fllow");
console.log("mytasdkss", JSON.stringify(myTask));
const toggleTask = (id) => {
    console.log("toggle task", id);
};
toggleTask("hlo");
//# sourceMappingURL=index.js.map