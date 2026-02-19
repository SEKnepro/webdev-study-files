<?php

namespace App\Controllers;

use App\Models\UserModel;
use App\Service\UserService;

class AdminController extends BaseController
{
    private ?UserService $userService = null;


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

    public function deleteUser(int $id): string
    {
        $this->getUserService()->deleteUser($id);
        return 'Deleted';
    }


    private function getUserService(): UserService
    {
        if ($this->userService === null) {
            $this->userService = new UserService();
        }
        return $this->userService;
    }
}
