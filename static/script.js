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

    const validTrees = [
        "classic",
        "snow",
        "pink",
        "slim",
        "golden",
        "fantasy"
    ];

    if (!validTrees.includes(type)) {
        return;
    }

    tree.dataset.treeStyle = type;

    const message = document.getElementById("previewMessage");

    const treeNames = {
        classic: "Classic Evergreen",
        snow: "Snow Queen",
        pink: "Pink Fantasy",
        slim: "Elegant Slim",
        golden: "Golden Glow",
        fantasy: "Fantasy Tree"
    };

    message.textContent =
        "✨ " + treeNames[type] + " selected!";
}
let selectedDecoration = null;
let decorationRotation = 0;
let decorationSize = 30;
// STEP 4: Add movable decorations

function addDecoration(decoration) {

    const tree = document.getElementById("christmasTree");

    const item = document.createElement("span");

    item.className = "tree-decoration-item";
    item.textContent = decoration;
item.style.fontSize = "30px";
item.dataset.rotation = "0";
item.dataset.size = "30";
    item.style.left = (25 + Math.random() * 50) + "%";
    item.style.top = (25 + Math.random() * 50) + "%";

    item.style.touchAction = "none";

    tree.appendChild(item);

    let dragging = false;

     item.addEventListener("pointerdown", function(event) {

    selectedDecoration = item;

    decorationRotation = Number(item.dataset.rotation);
    decorationSize = Number(item.dataset.size);

    document.getElementById("decorationSize").value = decorationSize;
    document.getElementById("decorationSizeValue").textContent =
        decorationSize + "px";

    dragging = true;
    item.setPointerCapture(event.pointerId);

});
    item.addEventListener("pointermove", function(event) {

        if (!dragging) return;

        const rect = tree.getBoundingClientRect();

        let x = event.clientX - rect.left;
        let y = event.clientY - rect.top;

        x = Math.max(10, Math.min(x, rect.width - 10));
        y = Math.max(10, Math.min(y, rect.height - 10));

        item.style.left = (x / rect.width * 100) + "%";
        item.style.top = (y / rect.height * 100) + "%";

    });

    item.addEventListener("pointerup", function() {
        dragging = false;
    });

    item.addEventListener("pointercancel", function() {
        dragging = false;
    });
    // Remove decoration on double click or double tap
item.addEventListener("dblclick", function() {
    item.remove();
});
}

// STEP 5: Toggle Christmas lights

function toggleLights() {

    const tree = document.getElementById("christmasTree");

    tree.classList.toggle("lights-on");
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
    selectTree("classic")
    const selectedTheme =
        localStorage.getItem("selectedTheme");

    const body = document.body;

    if (!body.classList.contains("studio-page")) {
        return;
    }

    body.classList.remove("theme-pink", "theme-midnight");

    if (selectedTheme === "pink") {
        body.classList.add("theme-pink");
    }

    else {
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
// STEP 51: Resize selected decoration

document.getElementById("decorationSize")?.addEventListener("input", function() {
    if (!selectedDecoration) return;

    decorationSize = Number(this.value);

    selectedDecoration.style.fontSize = decorationSize + "px";
    selectedDecoration.dataset.size = decorationSize;

    document.getElementById("decorationSizeValue").textContent =
        decorationSize + "px";
});


// Rotate selected decoration

function rotateDecoration(angle) {
    if (!selectedDecoration) return;

    decorationRotation += angle;

    selectedDecoration.dataset.rotation = decorationRotation;

    selectedDecoration.style.transform =
        "translate(-50%, -50%) rotate(" +
        decorationRotation + "deg)";
}


// Remove selected decoration

function removeSelectedDecoration() {
    if (!selectedDecoration) return;

    selectedDecoration.remove();
    selectedDecoration = null;
}
