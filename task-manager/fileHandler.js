const fs = require('fs');

// 1. Save tasks to file
function saveTasks(filePath, tasks) {
    // Check if the file path is valid before writing
    if (filePath === undefined || filePath === null || filePath === "") {
        console.log("Error: Invalid file path provided for saving.");
    } 
    else {
        const data = JSON.stringify(tasks);
        fs.writeFileSync(filePath, data, 'utf8');
    }
}
// 2. Load tasks from file

function loadTasks(filePath) {
    if (filePath === undefined || filePath === null || filePath === "") {
        return [];
    } 
    else if (!fs.existsSync(filePath)) {
        // File does not exist condition
        return [];
    } 
    else {
        // Safe to read file
        const fileData = fs.readFileSync(filePath, 'utf8');
        return JSON.parse(fileData);
    }
}

module.exports = {saveTasks, loadTasks};