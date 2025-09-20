import fs from 'fs-extra';
import path from 'path';

export default async function removeFile(filePath) {
    try {
        const exists = await fs.pathExists(filePath);
        
        if (!exists) {
            return null;
        }
        
        await fs.remove(filePath);
        return "yes";
    } catch (err) {
        console.error('Error removing file:', err);
        throw err;
    }
}

export async function moveFile(sourcePath, destinationPath) {
    try {
        const exists = await fs.pathExists(sourcePath);
        
        if (!exists) {
            return null;
        }
        
        const destDir = path.dirname(destinationPath);
        await fs.ensureDir(destDir);
        
        await fs.move(sourcePath, destinationPath, { overwrite: true });
        return "yes";
    } catch (err) {
        console.error('Error moving file:', err);
        throw err;
    }
}

export async function changeDirectory(targetPath) {
    try {
        const exists = await fs.pathExists(targetPath);
        
        if (!exists) {
            return null;
        }
        
        const stats = await fs.stat(targetPath);
        if (!stats.isDirectory()) {
            return "not_directory";
        }
        
        process.chdir(targetPath);
        return "yes";
    } catch (err) {
        console.error('Error changing directory:', err);
        throw err;
    }
}

export function getCurrentDirectory() {
    return process.cwd();
}