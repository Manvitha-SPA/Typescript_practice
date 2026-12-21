type TaskStatus = "todo" | "in progress" | "done";
export interface Task {
    readonly id: number;
    title: string;
    completed: boolean;
    priority: number;
    dueDate?: string;
    status?: TaskStatus;
}
export interface User {
    readonly id: number;
    name: string;
    email: string;
    role: string;
}
export {};
//# sourceMappingURL=task.model.d.ts.map