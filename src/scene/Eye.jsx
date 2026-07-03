import CustomShaderMaterial from 'three-custom-shader-material/vanilla'
import { useMemo, useEffect, useRef } from 'react'
import { useFrame, useThree } from "@react-three/fiber"
import * as THREE from 'three'
import { useControls } from 'leva'

import eyeVertexShader from '../shaders/eye/vertex.glsl'
import eyeFragmentShader from '../shaders/eye/fragment.glsl'

export default function Eye({position})
{   
    // const { uEyeScale } = useControls({
    //     uEyeScale: { value: 2.9, min: 1.0, max: 5.0, step: 0.01 }
    // })

    // animation
    const { animate, enableLook } = useControls({
        animate: true,
        enableLook: true
    })

    useFrame(({ clock }) => {
        if(animate)
        {
            eyeMaterial.uniforms.uTime.value = clock.elapsedTime
        }            
    })

    // eye rolling by mouse position
    const { mouse } = useThree()
    const eye = useRef()
    useFrame(() => {
        if (!eye.current) return

        if(enableLook)
        {
            // eye.current.rotation.y = mouse.x * 0.1
            // eye.current.rotation.x = -mouse.y * 0.1

            // smoother
            eye.current.rotation.y += (mouse.x * 0.2 - eye.current.rotation.y) * 0.1
            eye.current.rotation.x += (-mouse.y * 0.2 - eye.current.rotation.x) * 0.1
        }
        else{
            // just move an eye to the center again
            eye.current.rotation.y += (0 - eye.current.rotation.y) * 0.1
            eye.current.rotation.x += (0 - eye.current.rotation.x) * 0.1
        }
    })

    const { uBaseColor, uNoiseColor, uInnerColor, uLineColor, uLineFactor, uNoiseFrequency, uNoiseStrength } = useControls({
        uBaseColor: '#259ac1',
        uNoiseColor: '#b1a328',
        uInnerColor: '#30545e',
        uLineColor: '#276779',
        uLineFactor: { value: 0.5, min: 0, max: 1.0, step: 0.01 },
        uNoiseFrequency: { value: 15.0, min: 1.0, max: 35.0, step: 0.01 },
        uNoiseStrength: { value: 0.5, min: 0.0, max: 1.0, step: 0.01 },
    })

    const eyeMaterial = useMemo(() => {
        return new CustomShaderMaterial({
            baseMaterial: new THREE.MeshStandardMaterial,
            vertexShader: eyeVertexShader,
            fragmentShader: eyeFragmentShader,
            uniforms: {
                uTime: new THREE.Uniform(0),
                uBaseColor: new THREE.Uniform(new THREE.Color(uBaseColor)),
                uNoiseColor: new THREE.Uniform(new THREE.Color(uNoiseColor)),
                uInnerColor: new THREE.Uniform(new THREE.Color(uInnerColor)),
                uLineColor: new THREE.Uniform(new THREE.Color(uLineColor)),
                uLineFactor: new THREE.Uniform(uLineFactor),
                uNoiseFrequency: new THREE.Uniform(uNoiseFrequency),
                uNoiseStrength: new THREE.Uniform(uNoiseStrength),
            },
            roughness: 0.2
        })
    })

    return (
        <>
            <mesh material={eyeMaterial} position={position} scale={2.9} ref={eye}>
                <sphereGeometry args={[0.2, 32, 32]} />
            </mesh>
        </>

    )
}