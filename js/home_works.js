//gmail

const gmailInput = document.getElementById("gmail_input");
const gmailButton = document.getElementById("gmail_button");
const gmailResult = document.getElementById("gmail_result");

gmailButton.addEventListener("click", () => {
    const gmailValue = gmailInput.value.trim();

    const gmailRegExp = /^[a-zA-Z0-9._%+-]+@gmail\.com$/;

    if (gmailRegExp.test(gmailValue)) {
        gmailResult.textContent = "Valid Gmail ✅";
        gmailResult.style.color = "green";
    } else {
        gmailResult.textContent = "Invalid Gmail ❌";
        gmailResult.style.color = "red";
    }
});


//red block

const childBlock = document.querySelector(".child_block");
const parentBlock = document.querySelector(".parent_block");

let positionX = 0;
let positionY = 0;
let speed = 3;

let direction = "right";

function moveBlock() {
    const parentWidth = parentBlock.offsetWidth;
    const parentHeight = parentBlock.offsetHeight;
    const childWidth = childBlock.offsetWidth;
    const childHeight = childBlock.offsetHeight;

    if (direction === "right") {
        positionX += speed;
        if (positionX >= parentWidth - childWidth) {
            direction = "down";
        }
    }

    else if (direction === "down") {
        positionY += speed;
        if (positionY >= parentHeight - childHeight) {
            direction = "left";
        }
    }

    else if (direction === "left") {
        positionX -= speed;
        if (positionX <= 0) {
            direction = "up";
        }
    }

    else if (direction === "up") {
        positionY -= speed;
        if (positionY <= 0) {
            direction = "right";
        }
    }

    childBlock.style.left = positionX + "px";
    childBlock.style.top = positionY + "px";

    requestAnimationFrame(moveBlock);
}

moveBlock();