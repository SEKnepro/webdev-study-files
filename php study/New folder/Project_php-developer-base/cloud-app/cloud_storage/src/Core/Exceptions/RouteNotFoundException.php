<?php
namespace App\Core\Exceptions;

class RouteNotFoundException extends \Exception
{
    public function __construct(string $message = "Route not found", int $code = 404)
    {
        parent::__construct($message, $code);
    }
}
