function inchToFeet(inch) {
  const feet = parseInt(inch / 12);
  const fraction = inch % 12;
  const result = feet + "ft. " + fraction + "in.";
  return result;
}

const height = inchToFeet(75);
console.log(height);
