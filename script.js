document.addEventListener('DOMContentLoaded', () => {
    const visualizeBtn = document.getElementById('visualizeBtn');
    const numWallsInput = document.getElementById('numWalls');
    const wallHeightsInput = document.getElementById('wallHeights');
    const visualizationArea = document.getElementById('visualization-area');
    const errorMessage = document.getElementById('error-message');
    const visibleFromLeftEl = document.getElementById('visibleFromLeft');
    const visibleFromRightEl = document.getElementById('visibleFromRight');

    visualizeBtn.addEventListener('click', () => {
        // Reset
        visualizationArea.innerHTML = '';
        errorMessage.textContent = '';
        visibleFromLeftEl.textContent = 'Visible from Left: 0';
        visibleFromRightEl.textContent = 'Visible from Right: 0';

        const numWalls = parseInt(numWallsInput.value, 10);
        const heightsString = wallHeightsInput.value;

        // Validation
        if (isNaN(numWalls) || numWalls <= 0) {
            errorMessage.textContent = 'Error: Please enter a positive number of walls.';
            return;
        }

        const heightsArray = heightsString.split('#').map(h => parseInt(h, 10));
        if (heightsArray.length !== numWalls || heightsArray.some(isNaN)) {
            errorMessage.textContent = 'Error: Number of heights must match the number of walls, and all must be valid numbers.';
            return;
        }

        // Visualization
        let maxGlobalHeight = Math.max(...heightsArray);
        if (maxGlobalHeight === 0) maxGlobalHeight = 1;

        heightsArray.forEach((height) => {
            const wallDiv = document.createElement('div');
            wallDiv.classList.add('wall');
            wallDiv.setAttribute('data-height', height);
            const scaledHeight = (height / maxGlobalHeight) * 90;
            wallDiv.style.height = `${scaledHeight}%`;
            visualizationArea.appendChild(wallDiv);
        });

        const walls = document.querySelectorAll('.wall');

        // From Left
        let maxLeftHeight = -1;
        let leftVisibleCount = 0;
        for (let i = 0; i < heightsArray.length; i++) {
            if (heightsArray[i] > maxLeftHeight) {
                leftVisibleCount++;
                maxLeftHeight = heightsArray[i];
                walls[i].classList.add('visible-left');
            }
        }
        visibleFromLeftEl.textContent = `Visible from Left: ${leftVisibleCount}`;

        // From Right
        let maxRightHeight = -1;
        let rightVisibleCount = 0;
        for (let i = heightsArray.length - 1; i >= 0; i--) {
            if (heightsArray[i] > maxRightHeight) {
                rightVisibleCount++;
                maxRightHeight = heightsArray[i];
                if (walls[i].classList.contains('visible-left')) {
                    walls[i].classList.remove('visible-left');
                    walls[i].classList.add('visible-both');
                } else {
                    walls[i].classList.add('visible-right');
                }
            }
        }
        visibleFromRightEl.textContent = `Visible from Right: ${rightVisibleCount}`;
    });
});
