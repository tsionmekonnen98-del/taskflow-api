const command = process.argv[2];

const taskTitle = process.argv.slice(3).join(" ");

const validCommands = ["add", "list", "done", "delete"];

if (!command) {
    console.log("Error: Please provide a command.");
} 
else if (!validCommands.includes(command)) {
    console.log("Error: Invalid command.");
    console.log("Available commands: add, list, done, delete");
} 
else if (command === "add" && !taskTitle.trim()) {
    console.log("Error: Please provide a task title.");
}
else {
    console.log("Command:", command);
    console.log("Task:", taskTitle);
}