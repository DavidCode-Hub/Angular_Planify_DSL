export type TaskPriority= "high"|"low"| "medium" | "comleted"
export type Task = {
    
    id: string,
    title: string,
    description: string,
    priority: TaskPriority,
    status: string,
    createdAt: string,
    dueAt: string
  
}

