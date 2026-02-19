<?php

$a = rand(1, 9);
$b = 10 * rand(1, 3);
$c = $a * $b;

var_dump($a, $b);

switch (true) {
  case $c >= 0 && $c < 100:
    echo ">= 0, < 100";
    break;
  case $c >= 100 && $c < 200:
    echo ">= 100, < 200";
    break;
  case $c >= 200 && $c < 300:
    echo ">= 200, < 300";
    break;
}
