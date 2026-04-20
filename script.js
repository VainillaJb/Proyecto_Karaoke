const audio = document.getElementById('player');
const lines = document.querySelectorAll('.line'); // Usamos la clase .line

audio.addEventListener('timeupdate', () => {
    let currentTime = audio.currentTime;

    lines.forEach((line) => {
        let time = parseFloat(line.getAttribute('data-time'));
        
        if (currentTime >= time) {
            // Esto quita el brillo a todas las demás y se lo pone a la actual
            lines.forEach(l => l.classList.remove('active'));
            line.classList.add('active');
        }
    });
});
