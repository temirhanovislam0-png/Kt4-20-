import { v4 as uuidv4 } from "uuid";
import fs from "fs/promises";
import path from "path";

class FileService {
  async saveFile(file) {
    if (!file) throw new Error("Файл не передан");

    const MAX_SIZE = 5 * 1024 * 1024; // 5 МБ
    if (file.size > MAX_SIZE) {
      throw new Error("Файл слишком большой, максимум 5 МБ.");
    }

    const typeImage = [
      "image/jpeg",
      "image/jpg",
      "image/png",
      "image/gif",
      "image/webp",
    ];
    if (!typeImage.includes(file.mimetype)) {
      throw new Error(
        "Неверный формат. Разрешены только JPG, JPEG, PNG, WEBP, GIF."
      );
    }

    const fileType = file.name.split(".").pop();
    const filename = `${uuidv4()}.${fileType}`;
    const filePath = `./uploads/${filename}`;

    await file.mv(filePath);
    return filePath;
  }

  
  async saveFiles(files) {
    if (!files) return [];
    const list = Array.isArray(files) ? files : [files];
    const results = [];
    for (const file of list) {
      results.push(await this.saveFile(file));
    }
    return results;
  }


  async deleteFile(filePath) {
    if (!filePath) return;
    try {
      await fs.unlink(path.resolve(filePath));
    } catch (err) {
      if (err.code !== "ENOENT") {
        console.log("Ошибка удаления файла:", err.message);
      }
    }
  }

  async deleteFiles(filePaths = []) {
    for (const p of filePaths) {
      await this.deleteFile(p);
    }
  }
}

export default new FileService();