
export function addTask(tasks, title) {
    const newTask = {
        id: Date.now(),
        title: title,
        completed: false
    };

    return [...tasks, newTask];
}

export function listTasks(tasks) {
    return tasks;
}

export function completeTask(tasks, id) {
    return tasks.map(task => {
        if (task.id === id) {
            return { ...task, completed: true };
        }

        return task;
    });
}

export function deleteTask(tasks, id) {
    return tasks.filter(task => task.id !== id);
}
