function mostrarCorazon() {
    document.getElementById("musica").play();

    // Ocultar mensaje inicial
    document.getElementById("mensaje").style.display = "none";

    // Mostrar escena final
    document.getElementById("escenaFinal").style.display = "block";

    const canvas = document.getElementById("canvas");
    const ctx = canvas.getContext("2d");

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    let t = 0;

    function dibujar() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.fillStyle = "crimson";

        let matriz = [];

        for (let i = 0; i < 120; i++) {
            let x = 16 * Math.pow(Math.sin(t + i), 3);
            let y = -(13 * Math.cos(t + i)
                - 5 * Math.cos(2 * (t + i))
                - 2 * Math.cos(3 * (t + i))
                - Math.cos(4 * (t + i)));

            matriz.push([x, y]);
        }

        matriz.forEach(p => {
            ctx.beginPath();
            ctx.arc(
                canvas.width / 2 + p[0] * 15,
                canvas.height / 2 + p[1] * 15,
                4,
                0,
                Math.PI * 2
            );
            ctx.fill();
        });

        t += 0.05;
        requestAnimationFrame(dibujar);
    }

    dibujar();
}
