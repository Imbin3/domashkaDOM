const colors = document.querySelectorAll('.color'),
    kvadratiki = document.querySelectorAll('.kvadratik'),
    body = document.querySelector('body');

function changeColor() {
    colors.forEach((color, index) => {
        color.addEventListener('click', () => {
            const selectedColor = getComputedStyle(color).backgroundColor

            if (index > 4) {
                body.style.backgroundColor = selectedColor
            } else {
                kvadratiki.forEach(kv => {
                    kv.style.backgroundColor = selectedColor
                });
            }
        });
    });
}

changeColor()