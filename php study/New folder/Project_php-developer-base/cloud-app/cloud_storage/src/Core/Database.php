<?php
namespace Core;

/**
 * Класс для работы с базой данных.
 * Создает PDO-подключение к MySQL.
 */

class Database
{
    private \PDO $pdo;

    public function __construct()
    {
        $host = 'localhost';
        $db   = 'cloud_storage';
        $user = 'root';    // Стандартный пользователь XAMPP
        $pass = '';        // Пароль по умолчанию пустой
        $charset = 'utf8mb4';

        $dsn = "mysql:host=$host;dbname=$db;charset=$charset";
        $this->pdo = new \PDO($dsn, $user, $pass);
    }

    public function getPdo(): \PDO
    {
        return $this->pdo;
    }
}
