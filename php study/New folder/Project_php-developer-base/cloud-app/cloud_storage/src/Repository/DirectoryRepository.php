<?php

namespace App\Repository;

use PDO;

/**
 * Репозиторий для работы с директориями.
 */

class DirectoryRepository extends BaseRepository
{
     /**
     * Сохраняет новую директорию.
     * 
     * @param string $directoryName Название директории
     * @return bool Успешность операции
     */
    public function saveDirectory(string $directoryName): bool
    {
        $sql = "INSERT INTO `directories` (directory_name) VALUES ('{$directoryName}')";
        $statement = $this->pdo->prepare($sql);
        return $statement->execute();
    }

  /**
     * Получает директорию по ID.
     */
    public  function getDirectory(int $id): mixed
    {
        $sql = "SELECT * FROM `directories` WHERE `id` = {$id}";
        $statement = $this->pdo->prepare($sql);
        $statement->execute();
        return $statement->fetch(PDO::FETCH_ASSOC);
    }

  /**
     * Обновляет директорию.
     */
    public function updateDirectory(int $id, string $directoryName): void
    {
        $sql = "UPDATE `directories` SET `directory_name` = '{$directoryName}' WHERE `id` = {$id}";
        $statement = $this->pdo->prepare($sql);
        $statement->execute();
    }

  /**
     * Удаляет директорию по ID.
     */
    public function deleteDirectory(int $id): void
    {
        $sql = "DELETE FROM `directories` WHERE `id` = {$id}";
        $statement = $this->pdo->prepare($sql);
        $statement->execute();
    }
}
