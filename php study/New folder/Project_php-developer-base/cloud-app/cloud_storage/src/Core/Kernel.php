<?php

namespace App\Core;

use App\Core\Router;
use App\Core\Response;
use App\Core\Exceptions\RouteNotFoundException;

/**
 * Ядро приложения. Обрабатывает запросы, маршрутизацию и исключения.
 */

class Kernel
{
    public function handle(): Response
    {
        try {
            $router = new Router();
            $route = $router->resolve();
            
            [$controllerClass, $method] = $route['handler'];
            $controller = new $controllerClass();
            
            $result = $controller->$method(...$route['params']);
            
            return new Response(
                is_array($result) ? json_encode($result) : $result
            );
            
        } catch (RouteNotFoundException $e) {
            return (new Response(json_encode(['error' => $e->getMessage()])))
                ->setStatusCode(404);
                
        } catch (\Exception $e) {
            return (new Response(json_encode(['error' => 'Internal Server Error'])))
                ->setStatusCode(500);
        }
    }
}
