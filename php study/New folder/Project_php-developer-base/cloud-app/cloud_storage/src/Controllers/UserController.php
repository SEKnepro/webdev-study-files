<?php

namespace App\Controllers;

use App\Core\Exceptions\AuthError;
use App\Models\UserModel;
use App\Service\AuthService;
use App\Service\UserService;


class UserController extends BaseController
{
    private ?UserService $userService = null;
    private ?AuthService $authService = null;

    public function usersList(): array
    {
        /** @var UserModel[] $userModels */
        $userModels = $this->getUserService()->getUsersList();
        $response = [];
        foreach ($userModels as $model) {
            $response[] = $model->toArray();
        }
        return $response;
    }

    public function showUser(int $id): array
    {
        return $this->getUserService()->getUser($id)->toArray();
    }

    public function updateUser(int $id): array
    {
        return $this->getUserService()->updateUser($id, $this->getRequestData())->toArray();
    }

    public function registration(): array
{
    try {
        $email = $_POST['email'] ?? null;
        $password = $_POST['password'] ?? null;
        $age = $_POST['age'] ?? null;

        if (!$email || !$password) {
            return ['error' => 'Email and password are required'];
        }

        $authService = new AuthService();
        $result = $authService->registration($email, $password, $age);
        return ['message' => 'Registration successful', 'data' => $result];
    } catch (\Throwable $e) {
        return ['error' => 'Exception: ' . $e->getMessage(), 'trace' => $e->getTraceAsString()];
    }
}

    public function login(): array
    {
        $data = $this->getRequestData();
        try {
            return $this->getAuthService()->login($data['email'], $data['password'])->toArray();
        } catch (AuthError $exception) {
            return ['error' => $exception->getMessage()];
        }
    }

    public function logout(): bool
    {
        return $this->getAuthService()->logout();
    }

    public function resetPassword(): bool
    {
        $data = $this->getRequestData();
        return $this->getAuthService()->reset($data['email']);
    }

    public function updatePassword(): bool
    {
        $data = $this->getRequestData();
        return $this->getAuthService()->setNewPassword($data['email'], $data['password']);
    }

    private function getUserService(): UserService
    {
        if ($this->userService === null) {
            $this->userService = new UserService();
        }
        return $this->userService;
    }

    private function getAuthService(): AuthService
    {
        if ($this->authService === null) {
            $this->authService = new AuthService();
        }
        return $this->authService;
    }

    public function index()
    {
        return ['message' => 'Welcome to Cloud Storage API'];
    }
}
