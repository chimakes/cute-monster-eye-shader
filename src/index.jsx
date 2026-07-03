import { createRoot } from 'react-dom/client'
import './style.css'
import { Canvas, useThree } from '@react-three/fiber'
import { useControls } from 'leva'
import { useEffect } from 'react'
import Experience from './scene/Experience.jsx'

const root = createRoot(document.querySelector('#root'))

root.render(
    <>
        <Canvas
            camera={{
                position: [0, 1.2, 5.8],
                zoom: 1.5
            }}
        >
            <Experience />
        </Canvas>
        
        <div className="github-logo">
            <a href="https://github.com/chimakes/cute-monster-eye-shader" target="_blank">
                <img src="/assets/GitHub_Invertocat_Black.svg" alt="github logo" width="32" height="32" />
            </a>
        </div>
    </>
)