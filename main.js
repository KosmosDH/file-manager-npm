import removeFile, { moveFile, changeDirectory, getCurrentDirectory } from "./client.js";
import readline from 'readline';
import fs from 'fs-extra';
class InteractiveShell {
    constructor() {
        this.rl = readline.createInterface({
            input: process.stdin,
            output: process.stdout,
            prompt: '> '
        });
    }

    start() {
        console.log('File Manager Shell');
        console.log('Type "help" for available commands');
        console.log('Current directory:', getCurrentDirectory());
        console.log('----------------------------------------');
        
        this.rl.prompt();

        this.rl.on('line', async (line) => {
            const input = line.trim().split(/\s+/);
            const command = input[0];
            const args = input.slice(1);

            try {
                await this.handleCommand(command, args);
            } catch (err) {
                console.log('Error:', err.message);
            }
            
            this.rl.prompt();
        });

        this.rl.on('close', () => {
            console.log('\nGoodbye!');
            process.exit(0);
        });
    }

    async handleCommand(command, args) {
        switch (command) {
            case 'delete':
                if (args.length !== 1) {
                    console.log('Usage: delete <file-path>');
                    return;
                }
                await this.handleDelete(args[0]);
                break;

            case 'move':
                if (args.length !== 2) {
                    console.log('Usage: move <source-path> <destination-path>');
                    return;
                }
                await this.handleMove(args[0], args[1]);
                break;

            case 'cd':
                if (args.length !== 1) {
                    console.log('Usage: cd <directory-path>');
                    return;
                }
                await this.handleCd(args[0]);
                break;

            case 'pwd':
                console.log('Current directory:', getCurrentDirectory());
                break;

            case 'ls':
                await this.handleLs(args[0] || '.');
                break;

            case 'exit':
            case 'quit':
                this.rl.close();
                break;

            case 'help':
                this.showHelp();
                break;

            case '':
                break;

            default:
                console.log('Unknown command:', command);
                this.showHelp();
                break;
        }
    }

    async handleDelete(path) {
        const result = await removeFile(path);
        if (result === null) {
            console.log('File or directory doesn\'t exist');
        } else {
            console.log('Success! File/directory removed');
        }
    }

    async handleMove(source, destination) {
        const result = await moveFile(source, destination);
        if (result === null) {
            console.log('Source file or directory doesn\'t exist');
        } else {
            console.log('Success! File/directory moved');
        }
    }

    async handleCd(path) {
        const result = await changeDirectory(path);
        if (result === null) {
            console.log('Directory doesn\'t exist');
        } else if (result === "not_directory") {
            console.log('Path is not a directory');
        } else {
            console.log('Directory changed to:', getCurrentDirectory());
        }
    }

    async handleLs(dirPath) {
        try {
            const files = await fs.readdir(dirPath);
            console.log('Contents of', dirPath + ':');
            files.forEach(file => console.log('  ', file));
        } catch (err) {
            console.log('Error reading directory:', err.message);
        }
    }

    showHelp() {
        console.log('Available commands:');
        console.log('  delete <path>        - Delete file/directory');
        console.log('  move <src> <dest>  - rename file/directory');
        console.log('  cd <directory>       - Change directory');
        console.log('  pwd                  - Show current directory');
        console.log('  ls [directory]       - List directory contents');
        console.log('  exit/quit            - Exit the shell');
        console.log('  help                 - Show this help');
    }
}

const shell = new InteractiveShell();
shell.start();