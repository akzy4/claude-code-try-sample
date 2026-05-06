#!/bin/bash
# Bash ツール呼び出しをログに記録する hook
input=$(cat)
command=$(echo "$input" | jq -r '.tool_input.command // ""')
description=$(echo "$input" | jq -r '.tool_input.description // "No description"')
echo "$(date '+%Y-%m-%d %H:%M:%S') | $command | $description" >> ~/.claude/bash-command-log.txt
