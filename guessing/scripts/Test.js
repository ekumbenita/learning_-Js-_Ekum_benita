function calculateArea(shape, ...values) {
  switch (shape.toLowerCase()) {
    case 'circle':
      return Math.PI * values[0] * values[0];
    case 'rectangle':
      return values[0] * values[1];
    case 'triangle':
      return 0.5 * values[0] * values[1];
    case 'square':
      return values[0] * values[0];
    default:
      return "Unknown shape!";
  }
}

// Example:
// Note: It's just the format to import

console.log(calculateArea("circle", 5));
console.log(calculateArea("rectangle", 10, 5));