<?php

$list = [
    'a' => 'kgd',
    'b' => 'dme',
    'c' => 'spb',
];

$arr = array_keys($list);
$str = implode(' ', $arr);
echo $str;
