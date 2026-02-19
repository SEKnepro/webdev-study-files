<?php

$deposit = 100000; 
$interest_rate = 0.08; 
$rate_increase = 0.02; 

$current_deposit = $deposit; 
$years = 0; 

while ($current_deposit < 2 * $deposit) {
    $current_deposit = $current_deposit + ($interest_rate * $current_deposit);
    $years++;

    if ($years % 3 == 0) {
        $interest_rate += $rate_increase;
    }
}

echo "Сумма на депозите удвоится через " . $years . " лет и составит " . $current_deposit;