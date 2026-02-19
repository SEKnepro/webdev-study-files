<?php

namespace App\Controllers;

use App\Core\Exceptions\FileError;
use App\Service\FileService;
use App\Models\FileModel;

class FileController extends BaseController
{
    private ?FileService $fileService = null;

    /**
     * @return FileModel[]
     */
    public function listFiles(): array
    {
        /** @var FileModel[] $fileModels */
        $fileModels = $this->getFileService()->getList();
        $response = [];
        foreach ($fileModels as $model) {
            $response[] = $model->toArray();
        }
        return $response;
    }

    public function fileInfo(int $id): array
    {
        return $this->getFileService()->getFile($id)->toArray();
    }

    public function addFile(): array
{

        $data = $this->getDataFiles();
        
        if ($data['size'] > 2000000000) {
            throw new FileError('File size exceeds 2GB limit');
        }
        
        $safeName = $this->generateSafeFilename($data['name']);
        
        $result = $this->getFileService()->addNewFile($safeName, $data['tmp']);
        
        if (!$result) {
            throw new FileError('Failed to save file');
        }
        
        return [
            'message' => 'File uploaded successfully',
            'file_id' => $result,
            'file_name' => $safeName
        ];
}

private function generateSafeFilename(string $filename): string
{
    $clean = preg_replace("/[^a-zA-Z0-9\.\-_]/", "", $filename);
    return uniqid() . '_' . $clean;
}

    public function renameFile(int $id): array
    {
        return $this->getFileService()->rename($id, $this->getRequestData())->toArray();
    }

    public function deleteFile(int $id): void
    {
        $this->getFileService()->delete($id);
    }

    public function addDirectory(): bool
    {
        return $this->getFileService()->addDirectory($this->getRequestData()['directory_name']);
    }

    public function renameDirectory(int $id): void
    {
        $this->getFileService()->renameDirectory($id, $this->getRequestData());
    }

    public function directoryInfo(int $id): array
    {
        return $this->getFileService()->getDirectoryInfo($id);
    }

    public function deleteDirectory(int $id): void
    {
        $this->getFileService()->deleteDir($id);
    }


    public function getShareUsersList(int $fileId): array
    {
        return $this->getFileService()->getShareUsers($fileId);
    }

    public function addShareUserId(int $fileId, int $userId): array
    {
         return $this->getFileService()->addShareUserId($fileId, $userId);
    }

    public function removeShareUserId(int $fileId, int $userId): array
    {
        return $this->getFileService()->removeShareUserId($fileId, $userId);
    }

    private function getFileService(): ?FileService
    {
        if ($this->fileService === null) {
            $this->fileService = new FileService();
        }
        return $this->fileService;
    }
}
