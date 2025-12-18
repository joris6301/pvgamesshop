document.addEventListener('DOMContentLoaded', () => {
    // Selecteer alle tegels met de klasse 'hex-tile'
    const tiles = document.querySelectorAll('.hex-tile');

    tiles.forEach(tile => {
        // Lees de gewenste gloedkleur uit het data-attribuut
        const color = tile.dataset.color;

        // We verwerken alleen tegels met een gedefinieerde kleur
        if (color) {
            const glowClass = `glow-${color}`;

            // Wanneer de muis over het element beweegt
            tile.addEventListener('mouseover', () => {
                tile.classList.add(glowClass);
            });

            // Wanneer de muis het element verlaat
            tile.addEventListener('mouseout', () => {
                // Delay toevoegen is optioneel voor een subtiel effect
                setTimeout(() => {
                    tile.classList.remove(glowClass);
                }, 50);
            });
        }
    });
});
