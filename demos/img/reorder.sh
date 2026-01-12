#!/bin/bash

i=2
while [[ i -lt 10 ]]; do
	echo "\![screenshot](./demos/img/item_${i}.png)"
	(( i++ ))
done
