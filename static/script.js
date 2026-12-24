// =====================================
// TINSELTales - FINAL MAIN JAVASCRIPT
// =====================================

// Navigation
function welcomeMessage() {
    window.location.href = "/themes";
}

function chooseTheme(theme) {
    localStorage.setItem("selectedTheme", theme);
    window.location.href = "/create";
}

// Tree history
let undoStack = [];
let redoStack = [];
let selectedDecoration = null;
let restoringState = false;

function getTreeState() {
    const tree = document.getElementById("christmasTree");
    if (!tree) return null;

    const illustration = tree.querySelector(".tree-illustration");
    const message = document.getElementById("treePersonalMessage");

    return {
        style: tree.dataset.treeStyle || "classic",
        lights: tree.classList.contains("lights-on"),
        decorations: [...tree.querySelectorAll(".tree-decoration-item")].map(item => ({
            text: item.textContent,
            left: item.style.left,
            top: item.style.top,
            size: item.dataset.size || "30",
            rotation: item.dataset.rotation || "0"
        })),
        message: {
            text: message?.textContent || "",
            color: message?.style.color || "",
            font: message?.style.fontFamily || "",
            size: message?.style.fontSize || "",
            left: message?.style.left || "",
            top: message?.style.top || ""
        }
    };
}

function saveHistory() {
    if (restoringState) return;

    const state = getTreeState();
    if (!state) return;

    const snapshot = JSON.stringify(state);

    if (undoStack[undoStack.length - 1] !== snapshot) {
        undoStack.push(snapshot);
        if (undoStack.length > 50) undoStack.shift();
    }

    redoStack = [];
    updateHistoryButtons();
}

function updateHistoryButtons() {
    const undo = document.getElementById("undoButton");
    const redo = document.getElementById("redoButton");

    if (undo) undo.disabled = undoStack.length <= 1;
    if (redo) redo.disabled = redoStack.length === 0;
}

function restoreTreeState(state) {
    const tree = document.getElementById("christmasTree");
    if (!tree || !state) return;

    restoringState = true;

    tree.querySelectorAll(".tree-decoration-item, .fairy-light")
        .forEach(item => item.remove());

    tree.classList.remove("lights-on");
    selectedDecoration = null;

    selectTree(state.style);

    state.decorations.forEach(data => {
        addDecoration(data.text, data);
    });

    if (state.lights) {
        tree.classList.add("lights-on");
        createTreeLights();
    }

    const message = document.getElementById("treePersonalMessage");
    if (message) {
        message.textContent = state.message.text;
        message.style.color = state.message.color;
        message.style.fontFamily = state.message.font;
        message.style.fontSize = state.message.size;
        message.style.left = state.message.left;
        message.style.top = state.message.top;
    }

    restoringState = false;
    updateHistoryButtons();
}

function undoTree() {
    if (undoStack.length <= 1) return;

    redoStack.push(undoStack.pop());
    restoreTreeState(JSON.parse(undoStack[undoStack.length - 1]));
    updateHistoryButtons();
}

function redoTree() {
    if (!redoStack.length) return;

    const state = redoStack.pop();
    undoStack.push(state);
    restoreTreeState(JSON.parse(state));
    updateHistoryButtons();
}

// Tree styles
function selectTree(type) {
    const tree = document.getElementById("christmasTree");
    const illustration = tree?.querySelector(".tree-illustration");
    if (!tree || !illustration) return;

    const styles = {
        classic: ["none", "scaleX(1)"],
        snow: ["grayscale(0.85) brightness(1.65) saturate(0.3)", "scaleX(1)"],
        pink: ["hue-rotate(210deg) saturate(1.8) brightness(1.15)", "scaleX(1)"],
        slim: ["none", "scaleX(0.72)"],
        golden: ["hue-rotate(-65deg) saturate(1.8) brightness(1.2)", "scaleX(1)"],
        fantasy: ["hue-rotate(100deg) saturate(2) brightness(1.15)", "scaleX(1)"]
    };

    const names = {
        classic: "Classic Evergreen",
        snow: "Snow Queen",
        pink: "Pink Fantasy",
        slim: "Elegant Slim",
        golden: "Golden Glow",
        fantasy: "Fantasy Tree"
    };

    if (!styles[type]) return;

    tree.dataset.treeStyle = type;
    illustration.style.filter = styles[type][0];
    illustration.style.transform = styles[type][1];
    illustration.style.transformOrigin = "center bottom";

    const message = document.getElementById("previewMessage");
    if (message) message.textContent = "✨ " + names[type] + " selected!";

    if (!restoringState) saveHistory();
}

// Decorations
function addDecoration(decoration, savedData = null) {
    const tree = document.getElementById("christmasTree");
    if (!tree) return;

    const item = document.createElement("span");
    item.className = "tree-decoration-item";
    item.textContent = decoration;
    item.style.fontSize = (savedData?.size || 30) + "px";
    item.style.left = savedData?.left || (25 + Math.random() * 50) + "%";
    item.style.top = savedData?.top || (25 + Math.random() * 50) + "%";
    item.dataset.size = savedData?.size || "30";
    item.dataset.rotation = savedData?.rotation || "0";
    item.style.transform = `translate(-50%, -50%) rotate(${item.dataset.rotation}deg)`;

    tree.appendChild(item);

    let dragging = false;

    item.addEventListener("pointerdown", event => {
        event.preventDefault();

        selectedDecoration = item;

        document.querySelectorAll(".tree-decoration-item")
            .forEach(el => el.classList.remove("selected-decoration"));

        item.classList.add("selected-decoration");

        const slider = document.getElementById("decorationSize");
        const label = document.getElementById("decorationSizeValue");
        if (slider) slider.value = item.dataset.size;
        if (label) label.textContent = item.dataset.size + "px";

        dragging = true;
        item.setPointerCapture(event.pointerId);
    });

    item.addEventListener("pointermove", event => {
        if (!dragging) return;

        const rect = tree.getBoundingClientRect();
        const x = Math.max(10, Math.min(event.clientX - rect.left, rect.width - 10));
        const y = Math.max(10, Math.min(event.clientY - rect.top, rect.height - 10));

        item.style.left = (x / rect.width * 100) + "%";
        item.style.top = (y / rect.height * 100) + "%";
    });

    function stopDragging() {
        if (!dragging) return;
        dragging = false;
        saveHistory();
    }

    item.addEventListener("pointerup", stopDragging);
    item.addEventListener("pointercancel", stopDragging);

    item.addEventListener("dblclick", () => {
        item.remove();
        if (selectedDecoration === item) selectedDecoration = null;
        saveHistory();
    });

    if (!savedData) saveHistory();
}

// Lights
function createTreeLights() {
    const tree = document.getElementById("christmasTree");
    if (!tree) return;

    const colors = ["#fff2a6", "#ff6485", "#78eaff", "#ffcc55", "#ffffff"];
    const widths = [25, 43, 62, 80];

    for (let i = 0; i < 20; i++) {
        const light = document.createElement("span");
        light.className = "fairy-light";

        const row = Math.floor(i / 5);
        const column = i % 5;

        light.style.left = (50 - widths[row] / 2 + column * widths[row] / 4) + "%";
        light.style.top = (17 + row * 19 + (column % 2) * 3) + "%";
        light.style.animationDelay = (Math.random() * 2) + "s";
        light.style.backgroundColor = colors[i % colors.length];

        tree.appendChild(light);
    }
}

function toggleLights() {
    const tree = document.getElementById("christmasTree");
    if (!tree) return;

    const isOn = tree.classList.toggle("lights-on");
    tree.querySelectorAll(".fairy-light").forEach(light => light.remove());

    if (isOn) createTreeLights();
    saveHistory();
}

// Surprise and reset
function surpriseTree() {
    const decorations = ["🔴", "🎀", "🔔", "❄️", "🍬", "✨", "🟡", "💎"];

    clearTree();

    for (let i = 0; i < 10; i++) {
        addDecoration(decorations[Math.floor(Math.random() * decorations.length)]);
    }

    const message = document.getElementById("previewMessage");
    if (message) message.textContent = "🎁 A little Christmas surprise has arrived!";
}

function clearTree() {
    const tree = document.getElementById("christmasTree");
    if (!tree) return;

    tree.querySelectorAll(".tree-decoration-item, .fairy-light")
        .forEach(item => item.remove());

    tree.classList.remove("lights-on");
    selectedDecoration = null;

    const message = document.getElementById("previewMessage");
    if (message) message.textContent = "Your tree is ready for a fresh beginning! ✨";

    saveHistory();
}

function previewTree() {
    const message = document.getElementById("previewMessage");
    if (message) message.textContent = "✨ Your Christmas masterpiece is ready for preview!";
}

// Theme
function applySavedTheme() {
    const body = document.body;
    if (!body.classList.contains("studio-page")) return;

    const selectedTheme = localStorage.getItem("selectedTheme");

    body.classList.remove("theme-pink", "theme-midnight");
    body.classList.add(selectedTheme === "pink" ? "theme-pink" : "theme-midnight");

    selectTree("classic");
}

// Personalised message
function addCustomMessage() {
    const input = document.getElementById("customMessage");
    const message = document.getElementById("treeMessage");
    const treeMessage = document.getElementById("treePersonalMessage");

    if (!input || !message || !treeMessage) return;

    const text = input.value.trim();

    if (!text) {
        message.textContent = "Please write your Christmas wishes first! 💌";
        return;
    }

    treeMessage.textContent = text;
    treeMessage.style.color = document.getElementById("messageColor")?.value || "#ffffff";
    treeMessage.style.fontFamily = document.getElementById("messageFont")?.value || "Georgia";
    treeMessage.style.fontSize = document.getElementById("messageSize")?.value || "16px";

    message.textContent = "✨ Your customised Christmas wishes are on your tree! ✨";
    saveHistory();
}

function enableMessageDragging() {
    const tree = document.getElementById("christmasTree");
    const message = document.getElementById("treePersonalMessage");
    if (!tree || !message) return;

    let dragging = false;

    message.addEventListener("pointerdown", event => {
        if (!message.textContent.trim()) return;
        dragging = true;
        message.style.cursor = "grabbing";
        message.setPointerCapture(event.pointerId);
    });

    message.addEventListener("pointermove", event => {
        if (!dragging) return;

        const rect = tree.getBoundingClientRect();
        let x = Math.max(rect.width * 0.1, Math.min(event.clientX - rect.left, rect.width * 0.9));
        let y = Math.max(30, Math.min(event.clientY - rect.top, rect.height - 30));

        message.style.left = (x / rect.width * 100) + "%";
        message.style.top = (y / rect.height * 100) + "%";
    });

    function stopDragging() {
        if (!dragging) return;
        dragging = false;
        message.style.cursor = "grab";
        saveHistory();
    }

    message.addEventListener("pointerup", stopDragging);
    message.addEventListener("pointercancel", stopDragging);
}

// Decoration editor
function updateDecorationSize() {
    const slider = document.getElementById("decorationSize");
    const label = document.getElementById("decorationSizeValue");
    if (!slider || !selectedDecoration) return;

    selectedDecoration.style.fontSize = slider.value + "px";
    selectedDecoration.dataset.size = slider.value;

    if (label) label.textContent = slider.value + "px";
}

function rotateDecoration(angle) {
    if (!selectedDecoration) return;

    const rotation = Number(selectedDecoration.dataset.rotation || 0) + angle;
    selectedDecoration.dataset.rotation = rotation;
    selectedDecoration.style.transform = `translate(-50%, -50%) rotate(${rotation}deg)`;
    saveHistory();
}

function removeSelectedDecoration() {
    if (!selectedDecoration) return;

    selectedDecoration.remove();
    selectedDecoration = null;
    saveHistory();
}

const decorationSlider = document.getElementById("decorationSize");
if (decorationSlider) {
    decorationSlider.addEventListener("input", updateDecorationSize);
    decorationSlider.addEventListener("change", saveHistory);
}

// Sharing
function getShareLink() {
    const state = getTreeState();
    if (!state) return "";

    const encoded = btoa(unescape(encodeURIComponent(JSON.stringify(state))));
    return window.location.origin + "/create#tree=" + encodeURIComponent(encoded);
}

function shareTree() {
    const options = document.getElementById("shareOptions");
    if (options) options.hidden = !options.hidden;
}

async function copyTreeLink() {
    const link = getShareLink();

    try {
        await navigator.clipboard.writeText(link);
        alert("Your tree link has been copied! 🎄");
    } catch {
        window.prompt("Copy your Christmas tree link:", link);
    }
}

function shareWhatsApp() {
    const link = getShareLink();
    const text = encodeURIComponent("Look at my Christmas tree! 🎄 " + link);
    window.open("https://wa.me/?text=" + text, "_blank");
}

function shareEmail() {
    const link = getShareLink();
    window.location.href = "mailto:?subject=My%20Christmas%20Tree&body=" +
        encodeURIComponent("Look at my Christmas tree! 🎄\n\n" + link);
}

function shareTelegram() {
    const link = getShareLink();
    window.open("https://t.me/share/url?url=" + encodeURIComponent(link) +
        "&text=" + encodeURIComponent("Look at my Christmas tree! 🎄"), "_blank");
}

async function nativeShareTree() {
    const link = getShareLink();

    if (navigator.share) {
        try {
            await navigator.share({
                title: "My Christmas Tree",
                text: "Look at my Christmas tree! 🎄",
                url: link
            });
        } catch (error) {
            if (error.name !== "AbortError") alert("Sharing could not be opened.");
        }
    } else {
        copyTreeLink();
    }
}

// Restore a shared tree from its link
function loadSharedTree() {
    const match = window.location.hash.match(/tree=([^&]+)/);
    if (!match) return;

    try {
        const encoded = decodeURIComponent(match[1]);
        const state = JSON.parse(
            decodeURIComponent(escape(atob(encoded)))
        );

        restoreTreeState(state);

        undoStack = [JSON.stringify(state)];
        redoStack = [];
        updateHistoryButtons();

        // Enter shared-tree viewing mode
        const tree = document.getElementById("christmasTree");

        if (tree) {
            let current = tree;

            while (current && current !== document.body) {
                const parent = current.parentElement;

                if (!parent) break;

                [...parent.children].forEach(sibling => {
                    if (sibling !== current) {
                        sibling.style.display = "none";
                    }
                });

                current = parent;
            }
        }

        // Add the create-your-own button
        const button = document.createElement("button");

        button.textContent = "🎄 Create Your Own Tree";
        button.style.cssText = `
            position: fixed;
            top: 18px;
            left: 50%;
            transform: translateX(-50%);
            z-index: 99999;
            padding: 13px 22px;
            border: 1px solid rgba(255,255,255,0.5);
            border-radius: 30px;
            background: #a82d65;
            color: white;
            font-family: Georgia, serif;
            font-size: 15px;
            cursor: pointer;
            box-shadow: 0 4px 20px rgba(0,0,0,0.3);
        `;

        button.onclick = function() {
            window.location.href = "/create";
        };

        document.body.appendChild(button);

    } catch (error) {
        console.warn("The shared tree link could not be read.", error);
    }
}


// Snowfall
function createSnowfall() {
    const studio = document.querySelector(".studio-page");
    if (!studio || document.querySelector(".snowfall")) return;

    const container = document.createElement("div");
    container.className = "snowfall";

    for (let i = 0; i < 35; i++) {
        const snow = document.createElement("span");
        snow.className = "snowflake";
        snow.textContent = "❄";
        snow.style.left = Math.random() * 100 + "%";
        snow.style.animationDuration = (6 + Math.random() * 8) + "s";
        snow.style.animationDelay = (-Math.random() * 12) + "s";
        snow.style.fontSize = (8 + Math.random() * 12) + "px";
        container.appendChild(snow);
    }

    studio.appendChild(container);
}

// Startup
if (document.querySelector(".studio-page")) {
    applySavedTheme();
    enableMessageDragging();
    createSnowfall();
    loadSharedTree();

    if (!undoStack.length) saveHistory();
}
