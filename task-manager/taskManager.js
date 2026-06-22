// Adds a new task to the task list.
function addTask(tasks, task) {
    if (tasks === undefined || tasks === null) {
        return [];
    } 
    else if (task === undefined || task === "") {
        return tasks;
    } 
    else {
        tasks.push(task);
        return tasks;
    }
}



// Logs all tasks to the console.

function listTasks(tasks) {
    if (tasks === undefined || tasks === null) {
        console.log("No tasks available");
    } else if (tasks.length === 0) {
        console.log("Task list is empty");
    } else {
        for (let i = 0; i < tasks.length; i++) {
            console.log(`${i + 1}. ${tasks[i]}`);
        }
    }
}



module.exports = {
    addTask,
    listTasks,
};