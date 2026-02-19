<?php

$trueWord = 'mamba';
$shift = 666;

$encryptedWord = '';

// шифровка

for ($i = 0; $i < strlen($trueWord); $i++) {
    $char = $trueWord[$i];
    if ($char === ' ') {
        $encryptedWord .= ' '; 
    } elseif (ctype_lower($char)) { 
        $newChar = chr(((ord($char) - ord('a') + $shift) % 26 + 26) % 26 + ord('a'));
        $encryptedWord .= $newChar;
    } else {
        $encryptedWord .= $char; 
    }
}

echo $encryptedWord;

// расшифровка

$decryptedWord = '';

for ($i = 0; $i < strlen($encryptedWord); $i++) {
    $char = $encryptedWord[$i];
    if ($char === ' ') {
        $encryptedWord .= ' '; 
    } elseif (ctype_lower($char)) { 
        $newChar = chr(((ord($char) - ord('a') + -$shift) % 26 + 26) % 26 + ord('a'));
        $decryptedWord .= $newChar;
    } else {
        $decryptedWord .= $char; 
    }
}

echo (" " . $decryptedWord);
