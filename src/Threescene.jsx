import React from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Sphere } from "@react-three/drei";
import { useRef } from "react";


const AnimatedSphere = () => {

  const meshRef = useRef();


  useFrame((state) => {

    meshRef.current.rotation.x += 0.01;
    meshRef.current.rotation.y += 0.01;

  });


  return (
    <Sphere
      ref={meshRef}
      args={[1.5, 64, 64]}
      position={[0,0,0]}
    >

      <meshStandardMaterial
        color="#10b981"
        metalness={0.8}
        roughness={0.2}
      />

    </Sphere>
  );
};



const ThreeScene = () => {

  return (

    <div className="w-400px ">

      <Canvas camera={{ position:[0,0,5] }}>


        <ambientLight intensity={1}/>

        <pointLight
          position={[5,5,5]}
          intensity={100}
        />


        <AnimatedSphere />


      </Canvas>

    </div>

  );
};


export default ThreeScene;