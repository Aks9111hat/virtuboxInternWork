const gameContainer = document.getElementById("game-container");
const retryButton = document.getElementById("retry-button");
const stickCount = 15;
let caughtSticks = 0;

// Function to create a stick element
function createStick() {
  const stick = document.createElement("div");
  stick.classList.add("stick");
  stick.style.left = `${Math.random() * 90}%`; // Random horizontal position
  stick.style.animationDuration = `${Math.random() * 3 + 1}s`; // Random falling speed
  stick.addEventListener("click", () => {
    stick.style.display = "none"; // Hide the stick when clicked
    caughtSticks++;
    if (caughtSticks === stickCount) {
      setTimeout(() => {
        alert("You caught all the sticks!");
        retryButton.style.display = "block";
      }, 100);
    }
  });
  gameContainer.appendChild(stick);
}

// Function to start the game
function startGame() {
  for (let i = 0; i < stickCount; i++) {
    setTimeout(createStick, Math.random() * 3000); // Drop sticks randomly
  }
}

// Retry button event listener
retryButton.addEventListener("click", () => {
  caughtSticks = 0;
  retryButton.style.display = "none";
  gameContainer.innerHTML = ""; // Clear the game container
  startGame(); // Restart the game
});

// Start the game
startGame();



/*
function fallStick(stick) {
            const gameContainer = document.getElementById('game-container');
            const gameContainerHeight = gameContainer.clientHeight;
            const stickHeight = stick.clientHeight;

            const fallDuration = Math.random() * 1000 + 500; // Random duration between 500ms and 1500ms
            const fallDistance = gameContainerHeight - stickHeight;

            stick.style.animation = `fall ${fallDuration}ms linear`;

            setTimeout(() => {
                stick.style.animation = '';
            }, fallDuration);
        }

        function fallSticks() {
            document.getElementById('retry-button').style.display = 'none';
            const sticks = document.getElementsByClassName('stick');
            // const fallDelay = 500; // Delay between each stick's fall animation
            const fallDelay = Math.random() * 1000 + 500; // Random delay between 500ms and 1500ms
            let delay = 0;

            for (let i = 0; i < sticks.length; i++) {
                setTimeout(() => {
                    fallStick(sticks[i]);
                }, delay);

                delay += fallDelay;
            }
            document.getElementById('retry-button').style.display = 'block';
        }



        const retryButton = document.getElementById('retry-button');

        retryButton.addEventListener('click', () => {
            const sticks = document.getElementsByClassName('stick');

            for (let i = 0; i < sticks.length; i++) {
                sticks[i].style.animation = '';
                sticks[i].style.transform = '';
            }

            fallSticks();
        });
        document.addEventListener('DOMContentLoaded', () => {
            fallSticks();
        });
*/