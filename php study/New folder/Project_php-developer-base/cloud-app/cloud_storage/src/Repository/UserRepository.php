<?php

namespace App\Repository;

use App\Models\UserModel;
use PDO;


class UserRepository extends BaseRepository
{

    public function getList(): array
    {
        $sql = "SELECT * FROM `users` ";
        $statement = $this->pdo->prepare($sql);
        $statement->execute();
        $usersData = $statement->fetchAll(PDO::FETCH_ASSOC);
        $result = [];
        foreach ($usersData as $userData) {
            $userModel = UserModel::create($userData['email'], $userData['role']);
            $userModel->setId($userData['id']);
            $result[] = $userModel;
        }
        return $result;
    }

    public function getById(int $id): UserModel
    {
        $sql = "SELECT * FROM `users` where `id` = {$id}";
        $statement = $this->pdo->prepare($sql);
        $statement->execute();
        $userData = $statement->fetch(PDO::FETCH_ASSOC);
        $userModel = UserModel::create($userData['email'], $userData['role']);
        $userModel->setId($userData['id']);
        return $userModel;
    }

    public function save(UserModel $user): bool
    {
        if ($user->getId() > 0) {
            $sql = "UPDATE `users` SET
                `email`='{$user->getEmail()}',
                `role`='{$user->getRole()}',
                WHERE `id` = {$user->getId()}";
        } else {
            $sql = "INSERT INTO `users` (email, password, role) 
                    VALUES ('{$user->getEmail()}', '{$user->getHashedPassword()}', '{$user->getRole()}')";
        }
        $statement = $this->pdo->prepare($sql, [$user->getEmail(), $user->getHashedPassword(), $user->getRole()]);
        return $statement->execute();
    }

    public function delete(int $id): void
    {
        $sql = "DELETE FROM `users` WHERE `id` = {$id}";
        $statement = $this->pdo->prepare($sql);
        $statement->execute();
    }

    public function getByEmail(string $email): ?UserModel
    {
        $sql = "SELECT * FROM `users` WHERE `email` = '{$email}'";
        $statement = $this->pdo->prepare($sql);
        $statement->execute();
        $result = $statement->fetch(PDO::FETCH_ASSOC);
        return $result === false ? null : $this->mapToUserModel($result);
    }

    private function mapToUserModel(array $data): UserModel
    {
        $user = new UserModel();
        $user->setId($data['id']);
        $user->setEmail($data['email']);
        $user->setRole($data['role']);
        return $user;
    }

    public function getByAuthData(string $email, string $password): ?UserModel
    {
        $sql = "SELECT * FROM `users` WHERE `email` = '{$email}'";
        $statement = $this->pdo->prepare($sql);
        $statement->execute();
        $user = $statement->fetch(PDO::FETCH_ASSOC);
        if (password_verify($password, $user['password'])) {
            return $this->mapToUserModel($user);
        }
        return null;
    }

    public function updatePassword(string $email, string $password): bool
    {
        $sql = "UPDATE `users` SET `password` = '{$password}' WHERE `email` = '{$email}'";
        $statement = $this->pdo->prepare($sql);
        return $statement->execute();
    }
}
