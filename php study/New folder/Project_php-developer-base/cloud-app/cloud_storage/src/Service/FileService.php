<?php

namespace App\Service;

use App\Models\FileModel;
use App\Repository\DirectoryRepository;
use App\Repository\FileRepository;

class FileService
{
    public int $id;

    public function __construct(private ?FileRepository $fileRepository = null,
                                private ?DirectoryRepository $directoryRepository = null)
    {

    }

    public function getList(): array
    {
        return $this->getFileRepository()->getFilesList();
    }

    public function getFile(int $id): FileModel
    {
        return $this->getFileRepository()->getFileById($id);
    }


    public function addNewFile(string $name, string $tmp): int
{
    $uploadDir = 'files/';
    
    // Создаем директорию, если не существует
    if (!file_exists($uploadDir)) {
        mkdir($uploadDir, 0755, true);
    }
    
    $targetPath = $uploadDir . $name;
    
    // Перемещаем загруженный файл
    if (!move_uploaded_file($tmp, $targetPath)) {
        throw new FileError('Failed to move uploaded file');
    }
    
    // Сохраняем информацию в БД
    $result = $this->getFileRepository()->saveFile($targetPath);
    
    if (!$result) {
        unlink($targetPath);
        throw new FileError('Failed to save file info to database');
    }
    
    return $this->pdo->lastInsertId();
}

    public function rename(int $id, array $fileData): FileModel
    {
        $file = $this->getFileRepository()->getFileById($id);
        $directory = explode('/', $file->getFileName())[0];
        rename($file->getFileName(), $directory . '/' . $fileData['file_name']);
        $newFile = $file->updateFile($directory . '/' . $fileData['file_name']);
        $this->getFileRepository()->renameFile($id, $newFile->getFileName());
        return $newFile;
    }

    public function delete(int $id): bool
    {
        $file = $this->getfileRepository()->getFileById($id);
        $fileName = $file->getFileName();
        unlink($fileName);
        return $this->fileRepository->deleteFile($id);
    }

    public function addDirectory(string $directoryName): bool
    {
        if (file_exists("files/{$directoryName}")) {
            echo 'Папка с таким именем уже существует!';
        } else {
            mkdir("files/{$directoryName}", 0777);
        }
        return $this->getDirectoryRepository()->saveDirectory('files/' . $directoryName);
    }

    public function renameDirectory(int $id, array $directoryData): void
    {
        $directoryOldName = $this->getDirectoryInfo($id)['directory_name'];
        $directory = explode('/', $directoryOldName)[0];
        $this->getDirectoryRepository()->updateDirectory($id, $directory . '/' . $directoryData['directory_name']);
        rename($directoryOldName, $directory . '/' . $directoryData['directory_name']);
    }

    public function getDirectoryInfo(int $id): array
    {
        $directoryName = $this->getDirectoryRepository()->getDirectory($id)['directory_name'];
        $directoryContent = scandir($directoryName);
        $directoryFiles = [];
        foreach ($directoryContent as $content) {
            if ($content === '.' || $content === '..') {
                continue;
            } else {
                $directoryFiles[] = $content;
            }
        }
        return [
            'directory_name' => $directoryName,
            'directory_files' => $directoryFiles
        ];
    }

    public function deleteDir(int $id): void
    {
        $directoryName = $this->getDirectoryRepository()->getDirectory($id)['directory_name'];
        $filesInDirectory = scandir($directoryName);
        foreach ($filesInDirectory as $file) {
            if ($file === '.' || $file === '..') {
                continue;
            } else {
                unlink($directoryName . '/' . $file);
            }
        }
        rmdir($directoryName);
        $this->getDirectoryRepository()->deleteDirectory($id);
    }

    public function getShareUsers(int $fileId): array
    {
        return $this->getFileRepository()->getShareUsersList($fileId);
    }

    public function addShareUserId(int $fileId, int $userId): array
    {
        return $this->getFileRepository()->addUsersToFile($fileId, $userId);
    }

    public function removeShareUserId(int $fileId, int $userId): array
    {
        return $this->getFileRepository()->removeUsersFromFile($fileId, $userId);
    }


    private function getFileRepository(): FileRepository
    {
        if ($this->fileRepository === null) {
            $this->fileRepository = new FileRepository();
        }
        return $this->fileRepository;

    }

    private function getDirectoryRepository(): DirectoryRepository
    {
        if ($this->directoryRepository === null) {
            $this->directoryRepository = new DirectoryRepository();
        }
        return $this->directoryRepository;
    }
}
