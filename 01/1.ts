/* Advent of Code Day: 01 */
// 1. Transform the array values, L34 -> -34; R55 -> 55

import * as fs from "fs";

// Transform string values to numbers
function transformValues(values: string[]): number[] {
  console.log("transforming:");
  return values.map((value) => {
    const sign = value[0] === "L" ? -1 : 1;
    return sign * parseInt(value.substring(1), 10);
  });
}

// Read file and transform values
function readFileAndTransform(filePath: string): number[] {
  try {
    // Read file synchronously
    const data = fs.readFileSync(filePath, "utf-8");

    // Split by line and filter out any empty lines
    const lines = data.split("\n").filter((line) => line.trim() !== "");

    // Transform the read lines
    return transformValues(lines);
  } catch (error) {
    console.error(`Error reading file: ${error}`);
    return [];
  }
}

// Rotate the wheel based on the steps
function rotateWheel(current: number, steps: number): number {
  const wheelSize = 100; // Numbers from 0 to 99
  return (current + (steps % wheelSize) + wheelSize) % wheelSize;
}

// Example usage
const filePath = "./input.txt"; // Path to your file
const transformedValues = readFileAndTransform(filePath);
console.log("Transformed Values:", transformedValues);

// Initialize current position and counter
let currentPosition = 50;
let zeroCount = 0; // Counter for occurrences of position 0

// Rotate the wheel with the transformed values
transformedValues.forEach((steps) => {
  currentPosition = rotateWheel(currentPosition, steps);
  console.log(`After rotating ${steps}, new position is: ${currentPosition}`);

  // Check if the position is zero and increment the counter
  if (currentPosition === 0) {
    zeroCount++;
  }
});

// Output the count of occurrences when position is zero
console.log("Number of times position is zero:", zeroCount);
