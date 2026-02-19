<?php

namespace App\Models;

class FileModel
{
    public int $id;
    private string $fileName;
    public ?array $sharedUsers;


    public static function create(string $fileName, ?array $sharedUsers): self
    {
        $model = new self();
        $model->fileName = $fileName;
        $model->sharedUsers = $sharedUsers;
        return $model;
    }


    public function setId(int $id): self
    {
        $this->id = $id;
        return $this;
    }


    public function getFileName(): string
    {
        return $this->fileName;
    }


    public function updateFile(string $fileName): self
    {
        $this->fileName = $fileName;
        return $this;
    }


    public function toArray(): array
    {
        return [
            'id' => $this->id,
            'fileName' => $this->fileName,
            'shared_users' => $this->sharedUsers
        ];
    }
}
