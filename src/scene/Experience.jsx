import { Stage, OrbitControls } from "@react-three/drei"
import Monster from "./Monster.jsx"

export default function Experience()
{
    return <>
        <OrbitControls />

        <directionalLight position={[0.7, 0.3, 1.1]} intensity={1.5} />

        <Stage
            intensity={3}
            environment="city"
            shadows={{
                type: 'contact',
                opacity: 0.5,
                blur: 2.3,
            }}
            adjustCamera={false}
        >
            <Monster />
        </Stage>
    </>
}