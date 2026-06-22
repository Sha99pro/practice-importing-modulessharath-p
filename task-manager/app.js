const path = require("path");
const taskManager = require('./taskManager');
const fileHandler = require('./fileHandler');


// file path
//const filePath = `${__dirname}/tasks.json`);
const FILE_PATH = './tasks.json'

// 1. Load existing tasks from tasks.json
console.log("Loading existing tasks...");
let tasks = fileHandler.loadTasks(FILE_PATH);
console.log(tasks);


//  List initial tasks
console.log("Initial tasks loaded from file:");
taskManager.listTasks(tasks);

// 2. Add new tasks to the list
console.log("Adding new tasks...");
tasks = taskManager.addTask(tasks, "wrap birthday presents");
tasks = taskManager.addTask(tasks, "call the caterer");


// Testing edge cases from the taskManager logic
tasks = taskManager.addTask(tasks, "");


// 3. 4. List all tasks again to verify additions
console.log("Updated task list in memory:");
taskManager.listTasks(tasks);

// 4. Save the updated task list back to tasks.json
console.log("Saving your updated list back to file system...");
fileHandler.saveTasks(FILE_PATH, tasks);


console.log("Saved successfully");
