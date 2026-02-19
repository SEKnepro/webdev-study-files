<?php 

$str = 'Лето пришло';

$findSpace = strpos($str, ' ');
var_dump($findSpace);

$strNew = substr($str, 0, $findSpace);
var_dump($strNew);

$strNew2 = substr($str, $findSpace+1);
var_dump($strNew2);
