<?php 

$str = 'Я люблю море. Я лечу на море. Я умею плавать в море. Какое чистое море! Хочу на море. Завтра поедем на море';
$word = 'море';

$str = str_replace($word, mb_strtoupper($word), $str);
// echo $str;