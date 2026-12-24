// TinselTales - Navigation and Theme Selection

// Open the theme selection page
function welcomeMessage() {
    window.location.href = "/themes";
}

// Store the selected Christmas theme
function chooseTheme(theme) {

    localStorage.setItem("selectedTheme", theme);

    if (theme === "pink") {
        console.log("Pink Wonderland selected! 🎀");
    }

    else if (theme === "midnight") {
        console.log("Midnight Magic selected! 🌙");
    }

    // The decoration studio will be our next page
    window.location.href = "/create";
}
