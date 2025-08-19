'use client';
import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

type Shape =
  | 'TorusKnot'
  | 'Sphere'
  | 'Box'
  | 'Cone'
  | 'Cylinder'
  | 'Dodecahedron'
  | 'Icosahedron'
  | 'Octahedron'
  | 'Ring'
  | 'Tetrahedron'
  | 'Torus';


const ThreeDeeCharacter = ({ shape = 'TorusKnot' }: { shape?: Shape }) => {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!mountRef.current) return;

    const currentMount = mountRef.current;

    // Scene
    const scene = new THREE.Scene();
    scene.fog = new THREE.Fog(0x111111, 10, 25);

    // Camera
    const camera = new THREE.PerspectiveCamera(
      75,
      currentMount.clientWidth / currentMount.clientHeight,
      0.1,
      1000
    );
    camera.position.z = 5;

    // Renderer
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(currentMount.clientWidth, currentMount.clientHeight);
    renderer.setPixelRatio(window.devicePixelRatio);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    currentMount.appendChild(renderer.domElement);
    
    // Controls
    const controls = new OrbitControls( camera, renderer.domElement );
    controls.enableZoom = false;
    controls.enablePan = false;
    controls.autoRotate = true;
    controls.autoRotateSpeed = 0.5;


    // Lighting
    const hemisphereLight = new THREE.HemisphereLight(0xffffff, 0x444444, 1.5);
    hemisphereLight.position.set(0, 300, 0);
    scene.add(hemisphereLight);

    const directionalLight = new THREE.DirectionalLight(0xffffff, 2.5);
    directionalLight.position.set(8, 4, 8);
    directionalLight.castShadow = true;
    directionalLight.shadow.mapSize.width = 1024;
    directionalLight.shadow.mapSize.height = 1024;
    directionalLight.shadow.camera.near = 1;
    directionalLight.shadow.camera.far = 30;
    directionalLight.shadow.camera.left = -10;
    directionalLight.shadow.camera.right = 10;
    directionalLight.shadow.camera.top = 10;
    directionalLight.shadow.camera.bottom = -10;
    scene.add(directionalLight);

    // Ground plane
    const planeGeometry = new THREE.PlaneGeometry(50, 50);
    const planeMaterial = new THREE.ShadowMaterial({ opacity: 0.2 });
    const plane = new THREE.Mesh(planeGeometry, planeMaterial);
    plane.rotation.x = -Math.PI / 2;
    plane.position.y = -2;
    plane.receiveShadow = true;
    scene.add(plane);


    // Material
    const material = new THREE.MeshStandardMaterial({
      color: 0xcccccc,
      metalness: 0.85,
      roughness: 0.15,
      envMapIntensity: 1.0,
      flatShading: false
    });

    // Geometry
    let geometry;
    switch (shape) {
      case 'Sphere':
        geometry = new THREE.SphereGeometry(1.5, 64, 64);
        break;
      case 'Box':
        geometry = new THREE.BoxGeometry(2, 2, 2);
        break;
      case 'Cone':
        geometry = new THREE.ConeGeometry(1.5, 3, 64);
        break;
      case 'Cylinder':
        geometry = new THREE.CylinderGeometry(1, 1, 3, 64);
        break;
      case 'Dodecahedron':
        geometry = new THREE.DodecahedronGeometry(1.5);
        break;
      case 'Icosahedron':
        geometry = new THREE.IcosahedronGeometry(1.8);
        break;
      case 'Octahedron':
        geometry = new THREE.OctahedronGeometry(1.8);
        break;
      case 'Ring':
        geometry = new THREE.RingGeometry(1, 1.5, 64);
        break;
      case 'Tetrahedron':
        geometry = new THREE.TetrahedronGeometry(2);
        break;
      case 'Torus':
        geometry = new THREE.TorusGeometry(1.5, 0.5, 32, 100);
        break;
      case 'TorusKnot':
      default:
        geometry = new THREE.TorusKnotGeometry(1.2, 0.3, 200, 32);
        break;
    }
    
    const mesh = new THREE.Mesh(geometry, material);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    scene.add(mesh);
    camera.position.z = 7;


    // Animation loop
    const animate = () => {
      requestAnimationFrame(animate);
      controls.update();
      renderer.render(scene, camera);
    };
    animate();

    // Handle resize
    const handleResize = () => {
      if (currentMount) {
        camera.aspect = currentMount.clientWidth / currentMount.clientHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(currentMount.clientWidth, currentMount.clientHeight);
      }
    };
    window.addEventListener('resize', handleResize);

    // Cleanup
    return () => {
      window.removeEventListener('resize', handleResize);
      if (currentMount) {
         // Check if renderer.domElement is a child of currentMount before removing
        if (renderer.domElement.parentNode === currentMount) {
            currentMount.removeChild(renderer.domElement);
        }
      }
      controls.dispose();
    };
  }, [shape]);

  return <div ref={mountRef} className="w-full h-full" />;
};

export default ThreeDeeCharacter;
