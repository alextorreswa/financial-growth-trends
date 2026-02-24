# Tech Interview Prep: Analyzing Financial Growth Trends (Array)

## Problem
Given a sorted array of growth percentages (can include negatives), return a new array of squared values sorted non-decreasing.

## Approach
Use two pointers (left, right). The largest square comes from the larger absolute value at either end.
Fill the result from the back to the front.

## Flowchart
See: docs/flowchart.md

## Complexity
- Time: O(n) because we scan once with two pointers
- Space: O(n) for the output array

## Run
```bash
npm install
npm test