<?php

namespace App\Core;

use App\Models\UserModel;
use App\Repository\UserRepository;

/**
 * Компонент для работы с аутентификацией и безопасностью.
 */
class SecurityComponent
{
    private static ?UserModel $authUser;

    public function __construct()
    {
        $this->init();
    }

     /**
     * Загружает пользователя из куки.
     */
    private static function init(): void
    {
        $id = $_COOKIE['auth_user'] ?? null;
        if ($id === null) {
            return;
        }
        $user = (new UserRepository())->getById($id);
        self::$authUser = $user;
    }

     /**
     * Хеширует пароль с использованием password_hash().
     */
    public static function hashPassword(string $password): string
    {
        return password_hash($password, PASSWORD_DEFAULT);
    }
}
