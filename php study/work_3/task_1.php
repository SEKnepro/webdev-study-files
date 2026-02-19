<?php

$a = 7;
$b = 10 * rand(1, 3);

var_dump($a, $b);

if ($a * $b < 100) {
  echo "under 100";
} elseif ($a * $b < 200) {
  echo "under 200";
} else {
  echo "over 200";
}
