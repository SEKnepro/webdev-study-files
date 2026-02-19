<?php 

$list = [
    '1x' => 'bananas',
    '2x' => 'pineapple',
    '3x' => 'pear',
    '4x' => 'apple',
    '5x' => 'pear',
];

$a = sizeof($list);
var_dump($a);

$arrFlipped = array_flip($list);
var_dump($arrFlipped);

$b = sizeof($arrFlipped);
var_dump($b);
var_dump($a !== $b);
