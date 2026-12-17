import * as THREE from 'three';
import {createWorld} from './world/world.js';
import {createMech} from './mech/mech.js';
import {TransformationController} from './mech/transform.js';
import {FlightController} from './flight/flight.js';
import {createHUD} from './ui/hud.js';
import {AudioSystem} from './audio/audio.js';
import {MissionSystem} from './missions/missions.js';
import './style.css';
const canvas=document.querySelector('#game-canvas');
let gl=null; try{gl=document.createElement('canvas').getContext('webgl2',{failIfMajorPerformanceCaveat:false});}catch{}
if(!gl){document.querySelector('#webgl-error').hidden=false;document.querySelector('#app').style.display='none';throw new Error('WebGL 2 unavailable');}
const renderer=new THREE.WebGLRenderer({canvas,antialias:true,powerPreference:'high-performance'});
renderer.setPixelRatio(Math.min(devicePixelRatio,2));renderer.setSize(innerWidth,innerHeight);renderer.shadowMap.enabled=true;renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;
const scene=new THREE.Scene();scene.background=new THREE.Color(0x080d18);scene.fog=new THREE.FogExp2(0x080d18,.008);
const camera=new THREE.PerspectiveCamera(58,innerWidth/innerHeight,.1,900);camera.position.set(8,6,12);
const world=createWorld(THREE,scene), mech=createMech(THREE);scene.add(mech.root);
const audio=new AudioSystem(), transform=new TransformationController(mech,audio), flight=new FlightController(THREE,mech,camera,transform), hud=createHUD(transform,flight), missions=new MissionSystem(world,mech);
const clock=new THREE.Clock();let frames=0,ft=0;
addEventListener('resize',()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight);});
addEventListener('keydown',e=>{if(e.code==='Digit1')transform.setMode('battroid');if(e.code==='Digit2')transform.setMode('gerwalk');if(e.code==='Digit3')transform.setMode('fighter');if(e.code==='KeyR')flight.reset();if(e.code==='Space')audio.start();});
addEventListener('pointerdown',()=>audio.start(),{once:true});
function loop(){requestAnimationFrame(loop);const dt=Math.min(clock.getDelta(),.04);transform.update(dt);flight.update(dt);world.update(dt,clock.elapsedTime);missions.update(dt);hud.update(dt,flight);renderer.render(scene,camera);frames++;ft+=dt;if(ft>.5){document.querySelector('#fps').textContent=Math.round(frames/ft)+' FPS';frames=0;ft=0;}}loop();