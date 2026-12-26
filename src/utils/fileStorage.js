
import { readFile, writeFile, mkdir } from "node:fs/promises";
import path from "node:path";

export async function readJsonFile(filePath, defaultValue = []) {
    try {
        const data = await readFile(filePath, "utf8");

        return JSON.parse(data);
    } catch (error) {
        if (error.code === "ENOENT") {
            return defaultValue;
        }

        throw error;
    }
}

export async function writeJsonFile(filePath, data) {
    try {
        const directory = path.dirname(filePath);

        await mkdir(directory, { recursive: true });

        const jsonData = JSON.stringify(data, null, 2);

        await writeFile(filePath, jsonData, "utf8");
    } catch (error) {
        throw error;
    }
}
