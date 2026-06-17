import { useEffect, useRef } from "react";

const FilmGrain = () => {
    const canvasRef = useRef(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        const ctx = canvas.getContext("2d");
        let animationId;

        const resize = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        };

        const drawGrain = () => {
            const imageData = ctx.createImageData(canvas.width, canvas.height);
            const data = imageData.data;

            for (let i = 0; i < data.length; i += 4) {
                const grain = Math.random() * 255;
                data[i] = grain;
                data[i + 1] = grain;
                data[i + 2] = grain;
                data[i + 3] = Math.random() * 15; // very subtle transparency
            }

            ctx.putImageData(imageData, 0, 0);
            animationId = requestAnimationFrame(drawGrain);
        };

        resize();
        drawGrain();

        window.addEventListener("resize", resize);

        return () => {
            cancelAnimationFrame(animationId);
            window.removeEventListener("resize", resize);
        };
    }, []);

    return (
        <canvas
            ref={canvasRef}
            style={{
                position: "fixed",
                top: 0,
                left: 0,
                width: "100%",
                height: "100%",
                pointerEvents: "none",
                zIndex: 9999,
                opacity: 0.35,
            }}
        />
    );
};

export default FilmGrain;