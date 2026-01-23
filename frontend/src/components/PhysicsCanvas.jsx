import React, { useEffect, useRef } from 'react';
import Matter from 'matter-js';

const PhysicsCanvas = () => {
    const sceneRef = useRef(null);
    const engineRef = useRef(null);

    useEffect(() => {
        if (!sceneRef.current) return;

        // Module aliases
        const Engine = Matter.Engine,
            Render = Matter.Render,
            Runner = Matter.Runner,
            Bodies = Matter.Bodies,
            Composite = Matter.Composite;

        // Create an engine
        const engine = Engine.create();
        engineRef.current = engine;

        // Create a renderer
        const render = Render.create({
            element: sceneRef.current,
            engine: engine,
            options: {
                width: 800,
                height: 600,
                wireframes: false,
                background: '#f4f4f4'
            }
        });

        // Create two boxes and a ground using the Matter.js API
        // This is just a basic setup to prove Matter.js is working
        const boxA = Bodies.rectangle(400, 200, 80, 80);
        const boxB = Bodies.rectangle(450, 50, 80, 80);
        const ground = Bodies.rectangle(400, 610, 810, 60, { isStatic: true });

        // Add all of the bodies to the world
        Composite.add(engine.world, [boxA, boxB, ground]);

        // Run the renderer
        Render.run(render);

        // Create runner
        const runner = Runner.create();
        Runner.run(runner, engine);

        // Cleanup on unmount
        return () => {
            Render.stop(render);
            Runner.stop(runner);
            if (render.canvas) {
                render.canvas.remove();
            }
        };
    }, []);

    return <div ref={sceneRef} />;
};

export default PhysicsCanvas;
