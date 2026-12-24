// =====================================
// TINSELTales - MAIN JAVASCRIPT
// =====================================


// STEP 1: Welcome page navigation

function welcomeMessage() {
    window.location.href = "/themes";
}


// STEP 2: Theme selection

function chooseTheme(theme) {

    localStorage.setItem("selectedTheme", theme);

    window.location.href = "/create";
}


// STEP 3: Select Christmas tree style

function selectTree(type) {

    const tree = document.getElementById("christmasTree");
    const illustration = tree?.querySelector(".tree-illustration");

    if (!tree || !illustration) return;

    const treeStyles = {
        classic: {
            filter: "none",
            transform: "scaleX(1)"
        },
        snow: {
            filter: "grayscale(0.85) brightness(1.65) saturate(0.3)",
            transform: "scaleX(1)"
        },
        pink: {
            filter: "hue-rotate(210deg) saturate(1.8) brightness(1.15)",
            transform: "scaleX(1)"
        },
        slim: {
            filter: "none",
            transform: "scaleX(0.72)"
        },
        golden: {
            filter: "hue-rotate(-65deg) saturate(1.8) brightness(1.2)",
            transform: "scaleX(1)"
        },
        fantasy: {
            filter: "hue-rotate(100deg) saturate(2) brightness(1.15)",
            transform: "scaleX(1)"
        }
    };

    const treeNames = {
        classic: "Classic Evergreen",
        snow: "Snow Queen",
        pink: "Pink Fantasy",
        slim: "Elegant Slim",
        golden: "Golden Glow",
        fantasy: "Fantasy Tree"
    };

    if (!treeStyles[type]) return;

    tree.dataset.treeStyle = type;

    illustration.style.filter = treeStyles[type].filter;
    illustration.style.transform = treeStyles[type].transform;
    illustration.style.transformOrigin = "center bottom";

    const message = document.getElementById("previewMessage");

    if (message) {
        message.textContent = "✨ " + treeNames[type] + " selected!";
    }
}

// STEP 4: Add movable decorations

let selectedDecoration = null;

function addDecoration(decoration) {
    const tree = document.getElementById("christmasTree");
    if (!tree) return;

    const item = document.createElement("span");

    item.className = "tree-decoration-item";
    item.textContent = decoration;
    item.style.fontSize = "30px";
    item.style.left = (25 + Math.random() * 50) + "%";
    item.style.top = (25 + Math.random() * 50) + "%";
    item.style.transform = "translate(-50%, -50%) rotate(0deg)";
    item.dataset.rotation = "0";
    item.dataset.size = "30";

    tree.appendChild(item);

    let dragging = false;

    item.addEventListener("pointerdown", function(event) {
    event.preventDefault();

    selectedDecoration = item;

    document.querySelectorAll(".tree-decoration-item")
        .forEach(decoration => {
            decoration.classList.remove("selected-decoration");
        });

    item.classList.add("selected-decoration");

        const slider = document.getElementById("decorationSize");
        const sizeLabel = document.getElementById("decorationSizeValue");

        if (slider) slider.value = item.dataset.size;
        if (sizeLabel) sizeLabel.textContent = item.dataset.size + "px";

        dragging = true;
        item.setPointerCapture(event.pointerId);
    });

    item.addEventListener("pointermove", function(event) {
        if (!dragging) return;

        const rect = tree.getBoundingClientRect();

        const x = Math.max(10, Math.min(event.clientX - rect.left, rect.width - 10));
        const y = Math.max(10, Math.min(event.clientY - rect.top, rect.height - 10));

        item.style.left = (x / rect.width * 100) + "%";
        item.style.top = (y / rect.height * 100) + "%";
    });

    function stopDragging() {
        dragging = false;
    }

    item.addEventListener("pointerup", stopDragging);
    item.addEventListener("pointercancel", stopDragging);

    item.addEventListener("dblclick", function() {
        item.remove();
        if (selectedDecoration === item) selectedDecoration = null;
    });
}

// STEP 5: Toggle Christmas lights
function toggleLights() {
    const tree = document.getElementById("christmasTree");
    if (!tree) return;

    const isOn = tree.classList.toggle("lights-on");

    tree.querySelectorAll(".fairy-light").forEach(light => light.remove());

    if (!isOn) return;

    for (let i = 0; i < 20; i++) {
    const light = document.createElement("span");

    light.className = "fairy-light";

    const row = Math.floor(i / 5);
    const column = i % 5;

    const rowWidths = [25, 43, 62, 80];

    const width = rowWidths[row];

    light.style.left =
        (50 - width / 2 + column * width / 4) + "%";

    light.style.top =
        (17 + row * 19 + (column % 2) * 3) + "%";

    light.style.animationDelay =
        (Math.random() * 2) + "s";

    light.style.backgroundColor = [
        "#fff2a6",
        "#ff6485",
        "#78eaff",
        "#ffcc55",
        "#ffffff"
    ][i % 5];

    tree.appendChild(light);
    }
}

// STEP 6: Surprise Me

function surpriseTree() {

    const decorations = [
        "🔴", "🎀", "🔔", "❄️",
        "🍬", "✨", "🟡", "💎"
    ];

    clearTree();

    for (let i = 0; i < 10; i++) {

        const randomDecoration =
            decorations[
                Math.floor(Math.random() * decorations.length)
            ];

        addDecoration(randomDecoration);
    }

    document.getElementById("previewMessage").textContent =
        "🎁 A little Christmas surprise has arrived!";
}


// STEP 7: Reset Christmas tree

function clearTree() {

    const tree = document.getElementById("christmasTree");

    const decorations =
        tree.querySelectorAll(".tree-decoration-item");

    decorations.forEach(item => item.remove());

    tree.classList.remove("lights-on");

    document.getElementById("previewMessage").textContent =
        "Your tree is ready for a fresh beginning! ✨";
}


// STEP 8: Preview Christmas tree

function previewTree() {

    document.getElementById("previewMessage").textContent =
        "✨ Your Christmas masterpiece is ready for preview!";

}

// STEP 9: Apply the selected theme

function applySavedTheme() {

    const body = document.body;

    if (!body.classList.contains("studio-page")) {
        return;
    }

    selectTree("classic");

    const selectedTheme =
        localStorage.getItem("selectedTheme");

    body.classList.remove("theme-pink", "theme-midnight");

    if (selectedTheme === "pink") {
        body.classList.add("theme-pink");
    } else {
        body.classList.add("theme-midnight");
    }
}

// Apply theme when the studio opens
applySavedTheme();

// STEP 29: Display message on the Christmas tree
function addCustomMessage() {
    const input = document.getElementById("customMessage");
    const message = document.getElementById("treeMessage");
    const treeMessage = document.getElementById("treePersonalMessage");
    const color = document.getElementById("messageColor");
    const font = document.getElementById("messageFont");
    const size = document.getElementById("messageSize");

    const text = input.value.trim();

    if (text === "") {
        message.textContent =
            "Please write your Christmas wishes first! 💌";
        treeMessage.textContent = "";
        return;
    }

    treeMessage.textContent = text;
    treeMessage.style.color = color.value;
    treeMessage.style.fontFamily = font.value;
    treeMessage.style.fontSize = size.value;

    message.textContent =
        "✨ Your customised Christmas wishes are on your tree! ✨";
}
function enableMessageDragging() {
    const tree = document.getElementById("christmasTree");
    const message = document.getElementById("treePersonalMessage");

    if (!tree || !message) return;

    let dragging = false;

    message.addEventListener("pointerdown", function(event) {
        if (!message.textContent.trim()) return;

        dragging = true;
        message.style.cursor = "grabbing";
        message.setPointerCapture(event.pointerId);
    });

    message.addEventListener("pointermove", function(event) {
        if (!dragging) return;

        const rect = tree.getBoundingClientRect();

        let x = event.clientX - rect.left;
        let y = event.clientY - rect.top;

        x = Math.max(rect.width * 0.1,
            Math.min(x, rect.width * 0.9));

        y = Math.max(30,
            Math.min(y, rect.height - 30));

        message.style.left = (x / rect.width * 100) + "%";
        message.style.top = (y / rect.height * 100) + "%";
    });

    function stopDragging() {
        dragging = false;
        message.style.cursor = "grab";
    }

    message.addEventListener("pointerup", stopDragging);
    message.addEventListener("pointercancel", stopDragging);
}

enableMessageDragging();
function updateDecorationSize() {
    const slider = document.getElementById("decorationSize");
    const label = document.getElementById("decorationSizeValue");

    if (!slider || !selectedDecoration) return;

    const size = Number(slider.value);

    selectedDecoration.style.fontSize = size + "px";
    selectedDecoration.dataset.size = size;

    if (label) label.textContent = size + "px";
}

function rotateDecoration(angle) {

    if (!selectedDecoration) {
        return;
    }

    const rotation =
        Number(selectedDecoration.dataset.rotation || 0) + angle;

    selectedDecoration.dataset.rotation = rotation;

    selectedDecoration.style.transform =
        "translate(-50%, -50%) rotate(" + rotation + "deg)";
}

function removeSelectedDecoration() {
    if (!selectedDecoration) return;

    selectedDecoration.remove();
    selectedDecoration = null;
}

const decorationSlider = document.getElementById("decorationSize");

if (decorationSlider) {
    decorationSlider.addEventListener("input", updateDecorationSize);
}
// ==================================
// GENTLE CHRISTMAS SNOWFALL
// ==================================

function createSnowfall() {
    const studio = document.querySelector(".studio-page");

    if (!studio || document.querySelector(".snowfall")) return;

    const snowContainer = document.createElement("div");
    snowContainer.className = "snowfall";

    for (let i = 0; i < 35; i++) {
        const snow = document.createElement("span");

        snow.className = "snowflake";
        snow.textContent = "❄";

        snow.style.left = Math.random() * 100 + "%";
        snow.style.animationDuration = (6 + Math.random() * 8) + "s";
        snow.style.animationDelay = (-Math.random() * 12) + "s";
        snow.style.fontSize = (8 + Math.random() * 12) + "px";

        snowContainer.appendChild(snow);
    }

    studio.appendChild(snowContainer);
}

createSnowfall();
