<?php

require_once 'vendor/autoload.php';
error_reporting(E_ALL);

use App\Core\Kernel;

session_start();

$kernel = new Kernel();
$response = $kernel->handle();
echo $response;
