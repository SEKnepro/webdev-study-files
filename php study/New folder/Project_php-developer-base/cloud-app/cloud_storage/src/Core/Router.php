<?php

namespace App\Core;

use App\Controllers\AdminController;
use App\Controllers\FileController;
use App\Controllers\UserController;
use App\Core\Exceptions\RouteNotFoundException;

/**
 * Компонент для работы с аутентификацией и безопасностью.
 */

class Router
{
    private array $routes = [
        'GET' => [
            '/' => [UserController::class, 'index'],
            '/users/list' => [UserController::class, 'usersList'],
            '/users/get/{id}' => [UserController::class, 'showUser'],
            '/admin/users/list' => [AdminController::class, 'usersList'],
            '/files/list' => [FileController::class, 'listFiles'],
            '/files/get/{id}' => [FileController::class, 'fileInfo'],
            '/files/share/{id}' => [FileController::class, 'getShareUsersList'],
            '/directories/get/{id}' => [FileController::class, 'directoryInfo'],
            '/logout' => [UserController::class, 'logout']
        ],
        'POST' => [
            '/registration' => [UserController::class, 'registration'],
            '/login' => [UserController::class, 'login'],
            '/files/add' => [FileController::class, 'addFile'],
            '/directories/add' => [FileController::class, 'addDirectory'],
            '/password-reset' => [UserController::class, 'resetPassword']
        ],
        'PUT' => [
            '/users/update/{id}' => [UserController::class, 'updateUser'],
            '/admin/users/update/{id}' => [AdminController::class, 'updateUser'],
            '/files/rename/{id}' => [FileController::class, 'renameFile'],
            '/directories/rename/{id}' => [FileController::class, 'renameDirectory'],
            '/file/share/{id}/{user_id}' => [FileController::class, 'addShareUserId'],
            '/password-update' => [UserController::class, 'updatePassword']
        ],
        'DELETE' => [
            '/admin/users/delete/{id}' => [AdminController::class, 'deleteUser'],
            '/files/remove/{id}' => [FileController::class, 'deleteFile'],
            '/directories/delete/{id}' => [FileController::class, 'deleteDirectory'],
            '/file/share/delete/{id}/{user_id}' => [FileController::class, 'removeShareUserId']
        ]
    ];

    public function resolve(): array
    {
        $requestUri = parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH);
        $requestMethod = $_SERVER['REQUEST_METHOD'];

        // Удаляем базовый путь если есть
        $basePath = '/cloud-app/cloud_storage';
        if (strpos($requestUri, $basePath) === 0) {
            $requestUri = substr($requestUri, strlen($basePath));
        }

        // Проверяем точные совпадения без параметров
        if (isset($this->routes[$requestMethod][$requestUri])) {
            return [
                'handler' => $this->routes[$requestMethod][$requestUri],
                'params' => []
            ];
        }

        // Проверяем маршруты с параметрами
        foreach ($this->routes[$requestMethod] ?? [] as $route => $handler) {
            $pattern = $this->convertRouteToPattern($route);
            if (preg_match($pattern, $requestUri, $matches)) {
                $params = array_filter($matches, 'is_string', ARRAY_FILTER_USE_KEY);
                return [
                    'handler' => $handler,
                    'params' => array_values($params)
                ];
            }
        }

        // Если маршрут не найден - выбрасываем исключение
        throw new RouteNotFoundException("Route $requestUri not found");
    }

    private function convertRouteToPattern(string $route): string
    {
        return '#^' . preg_replace('/\{(\w+)\}/', '(?P<$1>[^/]+)', $route) . '$#';
    }
}
