// Take input from user
let color1 = prompt("Enter first primary color (red, blue, or yellow):").toLowerCase();
let color2 = prompt("Enter second primary color (red, blue, or yellow):").toLowerCase();

// Check for valid colors
let validColors = ["red", "blue", "yellow"];

if (!validColors.includes(color1) || !validColors.includes(color2)) {
    console.log("Invalid color entered.");
}

// Check if both colors are same
else if (color1 === color2) {
    console.log("Both colors are same.");
}

// Mix colors
else if (
    (color1 === "red" && color2 === "blue") ||
    (color1 === "blue" && color2 === "red")
) {
    console.log("purple");
}

else if (
    (color1 === "red" && color2 === "yellow") ||
    (color1 === "yellow" && color2 === "red")
) {
    console.log("orange");
}

else if (
    (color1 === "blue" && color2 === "yellow") ||
    (color1 === "yellow" && color2 === "blue")
) {
    console.log("green");
}
