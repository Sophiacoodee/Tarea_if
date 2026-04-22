let country = "Nicaragua";
let text = "";

if (country === "Guatemala") {
    text = "The typical food from Guatemala is tamales";
} else if (country === "El Salvador") {
    text = "The typical food from El Salvador is pupusas";
} else if (country === "Honduras") {
    text = "The typical food from Honduras is baleadas";
} else if (country === "Nicaragua") {
    text = "The typical food from Nicaragua is sopa de mondongo";
} else if (country === "Costa Rica") {
    text = "The typical food from Costa Rica is gallo pinto";
} else {
    text = "That country is not in the list";
}

document.getElementById("result").textContent = text;