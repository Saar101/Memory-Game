let steps = 0;
let matches = 0;
let firstTile = null;
let secondTile = null;
let lockBoard = false;
const tiles = [];
const images = [
    "images/image1.jpg",
    "images/image2.jpg",
    "images/image3.jpg",
    "images/image4.jpg",
    "images/image5.jpg",
    "images/image6.jpg",
    "images/image7.jpg",
    "images/image8.jpg",
    "images/image9.jpg",
    "images/image10.jpg",
    "images/image11.jpg",
    "images/image12.jpg",
    "images/image13.jpg",
    "images/image14.jpg",
    "images/image15.jpg"
];

function initializeGame() {
    steps = 0;
    matches = 0;
    firstTile = null;
    secondTile = null;
    lockBoard = false;
    document.getElementById("steps-counter").textContent = steps;
    document.getElementById("matches-counter").textContent = matches;
    createBoard();
}

function createBoard() {
    const board = document.getElementById("game-board");
    board.innerHTML = "";

    // Create shuffled tiles
    const tileImages = shuffle(images.concat(images));
    tileImages.forEach(value => {
        const tile = document.createElement("div");
        tile.className = "tile";
        tile.dataset.value = value; // Store the full image path
        tile.addEventListener("click", () => revealTile(tile));
        board.appendChild(tile);
        tiles.push(tile);
    });
}

function shuffle(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

function revealTile(tile) {
    if (lockBoard || tile === firstTile || tile.classList.contains("matched")) {
        return;
    }

    tile.innerHTML = ""; // Clear any existing content
    tile.classList.add("revealed");

    const image = document.createElement("img");
    image.src = tile.dataset.value; // Use the stored image path
    image.alt = "Memory tile image";
    tile.appendChild(image);

    if (!firstTile) {
        firstTile = tile;
        return;
    }

    secondTile = tile;
    steps++;
    document.getElementById("steps-counter").textContent = steps;
    checkMatch();
}

function checkMatch() {
    if (firstTile.dataset.value === secondTile.dataset.value) {
        firstTile.classList.add("matched");
        secondTile.classList.add("matched");
        matches++;
        document.getElementById("matches-counter").textContent = matches;
        resetSelection();

        if (matches === tiles.length / 2) {
            setTimeout(() => alert("Congratulations! You completed the game!"), 300);
        }
    } else {
        lockBoard = true;
        setTimeout(() => {
            firstTile.classList.remove("revealed");
            firstTile.innerHTML = "";
            secondTile.classList.remove("revealed");
            secondTile.innerHTML = "";
            resetSelection();
        }, 1000);
    }
}

function resetSelection() {
    firstTile = null;
    secondTile = null;
    lockBoard = false;
}

function newGame() {
    initializeGame();
}
