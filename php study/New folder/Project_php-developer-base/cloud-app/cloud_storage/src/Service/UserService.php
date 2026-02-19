<?php

namespace App\Service;

use App\Models\UserModel;
use App\Repository\UserRepository;


class UserService
{
    public function __construct(private ?UserRepository $repository = null)
    {

    }

    public function getUsersList(): array
    {
        return $this->getUserRepository()->getList();
    }

    public function getUser(int $id): UserModel
    {
        return $this->getUserRepository()->getById($id);
    }

    public function updateUser(int $id, array $userData): UserModel
    {
        $user = $this->getUserRepository()->getById($id);
        if (!isset($userData['email'])) {
            $userData['email'] = $user->getEmail();
        }
        if (!isset($userData['role'])) {
            $userData['role'] = $user->getRole();
        }
        $user->update($userData['email'], $userData['role']);
        $this->getUserRepository()->save($user);
        return $user;
    }

    public function deleteUser(int $id): void
    {
        $this->getUserRepository()->delete($id);
    }

    private function getUserRepository(): UserRepository
    {
        if ($this->repository === null) {
            $this->repository = new UserRepository();
        }
        return $this->repository;
    }
}
