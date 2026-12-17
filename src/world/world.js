export function createWorld(T,scene){
scene.add(new T.HemisphereLight(0xaac8e8,0x182033,1.7));
const sun=new T.DirectionalLight(0xffedda,3);sun.position.set(8,15,10);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);scene.add(sun);
const rim=new T.DirectionalLight(0x238bff,2);rim.position.set(-10,5,-8);scene.add(rim);
const floor=new T.Mesh(new T.PlaneGeometry(1000,1000),new T.MeshStandardMaterial({color:0x111b2b,metalness:.3,roughness:.8}));floor.rotation.x=-Math.PI/2;floor.position.y=-.08;floor.receiveShadow=true;scene.add(floor);
const grid=new T.GridHelper(500,100,0x31506d,0x1c2d43);grid.position.y=-.05;scene.add(grid);
const city=new T.Group(),m=new T.MeshStandardMaterial({color:0x17263a,metalness:.4,roughness:.7});
for(let i=0;i<42;i++){let h=5+Math.random()*20,b=new T.Mesh(new T.BoxGeometry(3+Math.random()*4,h,3+Math.random()*4),m),a=i/42*Math.PI*2,r=80+Math.random()*20;b.position.set(Math.cos(a)*r,h/2,Math.sin(a)*r);city.add(b);}scene.add(city);return{update(){}};
}