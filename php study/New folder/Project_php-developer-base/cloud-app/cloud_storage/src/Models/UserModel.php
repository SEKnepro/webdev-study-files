<?php

namespace App\Models;

use App\Core\SecurityComponent;

class UserModel
{
    private int $id = 0;
    private string $email = '';
    private string $hashedPassword = '';
    private string $role = 'user';


    public static function create(string $email, string $role): self
    {
        $model = new self();
        $model->email = $email;
        $model->role = $role;
        return $model;
    }

 
    public function update(string $email, string $role): self
    {
        $this->email = $email;
        $this->role = $role;
        return $this;
    }


    public function setId(int $id): self
    {
        $this->id = $id;
        return $this;
    }


    public function setEmail(string $email): self
    {
        $this->email = $email;
        return $this;
    }


    public function setRole(string $role): self
    {
        $this->role = $role;
        return $this;
    }


    public function getId(): int
    {
        return $this->id;
    }


    public function getEmail(): string
    {
        return $this->email;
    }


    public function getRole(): string
    {
        return $this->role;
    }


    public function getHashedPassword(): string
    {
        return $this->hashedPassword;
    }

    public function setHashedPassword(string $password): self
    {
        $this->hashedPassword = SecurityComponent::hashPassword($password);
        return $this;
    }

    public function toArray(): array
    {
        return [
            'id' => $this->id,
            'email' => $this->email,
            'role' => $this->role
        ];
    }
}
