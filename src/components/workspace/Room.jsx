import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Lightformer, OrbitControls, RoundedBox } from "@react-three/drei";
import * as THREE from "three";
import { neonTexture, plateTexture, spineTexture, whiteboardTexture } from "./textures";

// ---------------------------------------------------------------------------
// Camera views for each interactive object (position, look-at target)
// ---------------------------------------------------------------------------
export const OVERVIEW = { pos: [5.4, 4.1, 6.2], target: [0, 1.25, -0.7] };
// phones are portrait, so the camera sits further back and more front-on
export const OVERVIEW_MOBILE = { pos: [6.2, 7.6, 13.4], target: [-0.1, 1.1, -0.6] };
export const VIEWS = {
  monitor: { pos: [0.4, 1.5, -0.35], target: [0.4, 1.2, -2.6] },
  phone: { pos: [1.2, 1.28, -1.2], target: [1.48, 0.93, -2.3] },
  trophies: { pos: [-0.3, 1.75, -1.1], target: [-2.85, 1.58, -1.35] },
  whiteboard: { pos: [-0.3, 1.6, 0.95], target: [-2.96, 1.55, 0.9] },
  corkboard: { pos: [2.0, 1.75, -0.65], target: [2.05, 1.7, -2.97] },
  books: { pos: [0.0, 2.05, -0.85], target: [0.0, 2.2, -2.86] },
  frame: { pos: [-0.45, 1.25, -1.5], target: [-0.64, 0.93, -2.5] },
  neon: { pos: [1.9, 2.15, -0.75], target: [2.05, 2.45, -2.96] },
};
// on phones, pull every close-up back so the object fits the narrow screen
const viewFor = (key, isMobile) => {
  if (!key) return isMobile ? OVERVIEW_MOBILE : OVERVIEW;
  const v = VIEWS[key];
  if (!isMobile) return v;
  const k = 1.55;
  return { target: v.target, pos: v.pos.map((p, i) => v.target[i] + (p - v.target[i]) * k) };
};

// Load an image as a texture without suspending the whole scene
function useImageTexture(url) {
  const [tex, setTex] = useState(null);
  useEffect(() => {
    if (!url) return;
    let alive = true;
    new THREE.TextureLoader().load(url, (t) => {
      t.colorSpace = THREE.SRGBColorSpace;
      t.anisotropy = 4;
      if (alive) setTex(t);
    });
    return () => {
      alive = false;
    };
  }, [url]);
  return tex;
}

// Wraps an object: hover glow + lift, pointer cursor, click to focus
function Interactive({ id, hovered, setHovered, onSelect, children, position, rotation, active }) {
  const group = useRef();
  const lit = hovered === id || active;
  useEffect(() => {
    group.current?.traverse((o) => {
      if (!o.isMesh || !o.material?.emissive || o.userData.noGlow) return;
      if (o.userData.baseEmissive === undefined) {
        o.userData.baseEmissive = o.material.emissive.clone();
        o.userData.baseIntensity = o.material.emissiveIntensity;
      }
      if (lit) {
        o.material.emissive.set("#7a57db");
        o.material.emissiveIntensity = 0.28;
      } else {
        o.material.emissive.copy(o.userData.baseEmissive);
        o.material.emissiveIntensity = o.userData.baseIntensity;
      }
    });
  }, [lit]);
  useFrame((_, dt) => {
    if (!group.current) return;
    const target = hovered === id ? 1.035 : 1;
    const s = group.current.scale.x + (target - group.current.scale.x) * (1 - Math.exp(-12 * dt));
    group.current.scale.setScalar(s);
  });
  return (
    <group
      ref={group}
      position={position}
      rotation={rotation}
      onPointerOver={(e) => {
        e.stopPropagation();
        setHovered(id);
      }}
      onPointerOut={(e) => {
        e.stopPropagation();
        setHovered((h) => (h === id ? null : h));
      }}
      onClick={(e) => {
        e.stopPropagation();
        if (e.delta < 6) onSelect(id);
      }}
    >
      {children}
    </group>
  );
}

const Mat = ({ color, rough = 0.8, metal = 0, ...rest }) => (
  <meshStandardMaterial color={color} roughness={rough} metalness={metal} {...rest} />
);

// ---------------------------------------------------------------------------
function Shell() {
  return (
    <group>
      {/* floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[6, 6]} />
        <Mat color="#2a2338" rough={0.9} />
      </mesh>
      {/* floor planks */}
      {Array.from({ length: 11 }, (_, i) => (
        <mesh key={i} position={[-3 + (i + 1) * 0.5, 0.002, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[0.012, 6]} />
          <meshBasicMaterial color="#1d1828" />
        </mesh>
      ))}
      {/* back wall */}
      <mesh position={[0, 1.6, -3]} receiveShadow>
        <planeGeometry args={[6, 3.2]} />
        <Mat color="#171b36" />
      </mesh>
      {/* left wall */}
      <mesh position={[-3, 1.6, 0]} rotation={[0, Math.PI / 2, 0]} receiveShadow>
        <planeGeometry args={[6, 3.2]} />
        <Mat color="#1b1f3d" />
      </mesh>
      {/* skirting */}
      <mesh position={[0, 0.05, -2.99]}>
        <boxGeometry args={[6, 0.1, 0.02]} />
        <Mat color="#0f1226" />
      </mesh>
      <mesh position={[-2.99, 0.05, 0]}>
        <boxGeometry args={[0.02, 0.1, 6]} />
        <Mat color="#0f1226" />
      </mesh>
      {/* slab edges so the diorama reads as a cut-away */}
      <mesh position={[0, -0.08, 0]}>
        <boxGeometry args={[6.04, 0.16, 6.04]} />
        <Mat color="#0c0e1f" />
      </mesh>
      {/* LED strip along the top of the back wall */}
      <mesh position={[0, 3.12, -2.97]}>
        <boxGeometry args={[6, 0.03, 0.03]} />
        <meshBasicMaterial color="#33c2cc" toneMapped={false} />
      </mesh>
      <mesh position={[-2.97, 3.12, 0]}>
        <boxGeometry args={[0.03, 0.03, 6]} />
        <meshBasicMaterial color="#7a57db" toneMapped={false} />
      </mesh>
      {/* rug */}
      <mesh position={[0.4, 0.006, -1.0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <circleGeometry args={[1.45, 48]} />
        <Mat color="#3b2f5c" rough={1} />
      </mesh>
      <mesh position={[0.4, 0.007, -1.0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[1.25, 1.3, 48]} />
        <meshBasicMaterial color="#5a4a86" />
      </mesh>
    </group>
  );
}

function Desk() {
  return (
    <group>
      <RoundedBox args={[2.7, 0.07, 1.05]} radius={0.02} position={[0.4, 0.74, -2.38]} castShadow receiveShadow>
        <Mat color="#5b4636" rough={0.6} />
      </RoundedBox>
      {[[-0.85, -2.8], [1.65, -2.8], [-0.85, -1.95], [1.65, -1.95]].map(([x, z]) => (
        <mesh key={`${x}${z}`} position={[x, 0.37, z]} castShadow>
          <boxGeometry args={[0.06, 0.74, 0.06]} />
          <Mat color="#1c1c24" rough={0.4} metal={0.6} />
        </mesh>
      ))}
      {/* under-desk glow strip */}
      <mesh position={[0.4, 0.69, -1.87]}>
        <boxGeometry args={[2.5, 0.015, 0.015]} />
        <meshBasicMaterial color="#7a57db" toneMapped={false} />
      </mesh>
      {/* keyboard */}
      <RoundedBox args={[0.85, 0.03, 0.27]} radius={0.01} position={[0.4, 0.79, -2.1]} castShadow>
        <Mat color="#1d2033" rough={0.5} />
      </RoundedBox>
      {Array.from({ length: 4 }, (_, r) =>
        Array.from({ length: 14 }, (_, k) => (
          <mesh key={`${r}-${k}`} position={[0.4 - 0.37 + k * 0.057, 0.81, -2.2 + r * 0.06]}>
            <boxGeometry args={[0.045, 0.012, 0.045]} />
            <Mat color={(r + k) % 9 === 0 ? "#7a57db" : "#2b2f48"} rough={0.6} />
          </mesh>
        ))
      )}
      {/* mouse + pad */}
      <mesh position={[1.05, 0.78, -2.1]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[0.34, 0.28]} />
        <Mat color="#141627" />
      </mesh>
      <mesh position={[1.05, 0.8, -2.1]} scale={[0.6, 0.35, 1]} castShadow>
        <sphereGeometry args={[0.06, 16, 12]} />
        <Mat color="#d9dbe8" rough={0.3} />
      </mesh>
      {/* mug */}
      <group position={[-0.42, 0.775, -2.0]}>
        <mesh position={[0, 0.07, 0]} castShadow>
          <cylinderGeometry args={[0.055, 0.05, 0.14, 24]} />
          <Mat color="#e9e4f5" rough={0.4} />
        </mesh>
        <mesh position={[0.065, 0.075, 0]} rotation={[0, 0, Math.PI / 2]}>
          <torusGeometry args={[0.03, 0.01, 8, 16]} />
          <Mat color="#e9e4f5" rough={0.4} />
        </mesh>
        <mesh position={[0, 0.135, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <circleGeometry args={[0.048, 20]} />
          <Mat color="#3b2414" rough={0.2} />
        </mesh>
        <Steam />
      </group>
      {/* chair */}
      <group position={[0.4, 0, -1.35]} rotation={[0, 0.18, 0]}>
        <RoundedBox args={[0.6, 0.08, 0.56]} radius={0.03} position={[0, 0.5, 0]} castShadow>
          <Mat color="#2d2a4a" rough={0.7} />
        </RoundedBox>
        <RoundedBox args={[0.58, 0.7, 0.07]} radius={0.03} position={[0, 0.9, 0.27]} rotation={[-0.12, 0, 0]} castShadow>
          <Mat color="#2d2a4a" rough={0.7} />
        </RoundedBox>
        <mesh position={[0, 0.26, 0]} castShadow>
          <cylinderGeometry args={[0.03, 0.03, 0.46, 12]} />
          <Mat color="#15151c" metal={0.7} rough={0.3} />
        </mesh>
        {[0, 1, 2, 3, 4].map((i) => (
          <mesh key={i} position={[Math.cos((i / 5) * Math.PI * 2) * 0.2, 0.04, Math.sin((i / 5) * Math.PI * 2) * 0.2]} rotation={[0, -(i / 5) * Math.PI * 2, 0]}>
            <boxGeometry args={[0.4, 0.03, 0.04]} />
            <Mat color="#15151c" metal={0.7} rough={0.3} />
          </mesh>
        ))}
      </group>
    </group>
  );
}

function Steam() {
  const refs = useRef([]);
  useFrame(({ clock }) => {
    refs.current.forEach((m, i) => {
      if (!m) return;
      const t = (clock.elapsedTime * 0.35 + i / 3) % 1;
      m.position.set(Math.sin(t * 6 + i) * 0.015, 0.16 + t * 0.22, 0);
      m.material.opacity = Math.sin(t * Math.PI) * 0.12;
      m.scale.setScalar(0.4 + t * 0.6);
    });
  });
  return [0, 1, 2].map((i) => (
    <mesh key={i} ref={(el) => (refs.current[i] = el)}>
      <sphereGeometry args={[0.018, 8, 8]} />
      <meshBasicMaterial color="#ffffff" transparent opacity={0} depthWrite={false} />
    </mesh>
  ));
}

function Monitor({ imageUrl }) {
  const tex = useImageTexture(imageUrl);
  return (
    <group>
      <RoundedBox args={[1.36, 0.82, 0.05]} radius={0.02} position={[0.4, 1.28, -2.645]} castShadow>
        <Mat color="#0d0f1c" rough={0.35} metal={0.4} />
      </RoundedBox>
      <mesh position={[0.4, 1.285, -2.617]} userData={{ noGlow: true }}>
        <planeGeometry args={[1.28, 0.72]} />
        {tex ? <meshBasicMaterial key={tex.uuid} map={tex} color="#ffffff" toneMapped={false} /> : <meshBasicMaterial key="off" color="#141a3a" />}
      </mesh>
      <mesh position={[0.4, 0.98, -2.7]} castShadow>
        <boxGeometry args={[0.07, 0.42, 0.04]} />
        <Mat color="#1b1d2c" metal={0.6} rough={0.3} />
      </mesh>
      <RoundedBox args={[0.38, 0.025, 0.22]} radius={0.01} position={[0.4, 0.785, -2.64]} castShadow>
        <Mat color="#1b1d2c" metal={0.6} rough={0.3} />
      </RoundedBox>
    </group>
  );
}

function Phone({ poster, video, playing }) {
  const posterTex = useImageTexture(poster);
  const [videoTex, setVideoTex] = useState(null);
  useEffect(() => {
    if (!playing || !video) return;
    const el = document.createElement("video");
    Object.assign(el, { src: video, muted: true, loop: true, playsInline: true, crossOrigin: "anonymous" });
    el.play().catch(() => {});
    const t = new THREE.VideoTexture(el);
    t.colorSpace = THREE.SRGBColorSpace;
    setVideoTex(t);
    return () => {
      el.pause();
      el.removeAttribute("src");
      el.load();
      t.dispose();
      setVideoTex(null);
    };
  }, [playing, video]);
  const map = videoTex || posterTex;
  return (
    <group>
      {/* stand */}
      <mesh position={[0, -0.13, 0.03]} rotation={[0.5, 0, 0]} castShadow>
        <boxGeometry args={[0.12, 0.02, 0.16]} />
        <Mat color="#3a3d55" metal={0.5} rough={0.4} />
      </mesh>
      <RoundedBox args={[0.36, 0.2, 0.016]} radius={0.012} castShadow>
        <Mat color="#0b0c14" rough={0.3} metal={0.3} />
      </RoundedBox>
      <mesh position={[0, 0, 0.0085]} userData={{ noGlow: true }}>
        <planeGeometry args={[0.33, 0.18]} />
        {map ? <meshBasicMaterial key={map.uuid} map={map} color="#ffffff" toneMapped={false} /> : <meshBasicMaterial key="off" color="#1a2040" />}
      </mesh>
    </group>
  );
}

function Lamp({ lightRef }) {
  return (
    <group position={[-0.8, 0.775, -2.5]}>
      <mesh castShadow>
        <cylinderGeometry args={[0.1, 0.12, 0.03, 24]} />
        <Mat color="#20222f" metal={0.6} rough={0.35} />
      </mesh>
      <mesh position={[0.02, 0.3, 0]} rotation={[0, 0, -0.2]} castShadow>
        <cylinderGeometry args={[0.012, 0.012, 0.6, 8]} />
        <Mat color="#20222f" metal={0.6} rough={0.35} />
      </mesh>
      <mesh position={[0.17, 0.6, 0.06]} rotation={[0.3, 0, -1.25]} castShadow>
        <cylinderGeometry args={[0.012, 0.012, 0.36, 8]} />
        <Mat color="#20222f" metal={0.6} rough={0.35} />
      </mesh>
      <group position={[0.33, 0.62, 0.17]} rotation={[0.5, 0, -0.5]}>
        <mesh castShadow>
          <coneGeometry args={[0.1, 0.16, 24, 1, true]} />
          <Mat color="#d9a24a" metal={0.3} rough={0.4} side={THREE.DoubleSide} />
        </mesh>
        <mesh position={[0, -0.05, 0]}>
          <sphereGeometry args={[0.035, 12, 12]} />
          <meshBasicMaterial color="#ffe2b0" toneMapped={false} />
        </mesh>
      </group>
      <spotLight
        ref={lightRef}
        position={[0.33, 0.58, 0.2]}
        angle={0.75}
        penumbra={0.7}
        distance={5}
        decay={1.4}
        color="#ffbf7a"
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-bias={-0.0005}
      />
    </group>
  );
}

function Plant({ position }) {
  return (
    <group position={position}>
      <mesh position={[0, 0.2, 0]} castShadow>
        <cylinderGeometry args={[0.2, 0.15, 0.4, 20]} />
        <Mat color="#c96f4a" rough={0.9} />
      </mesh>
      {Array.from({ length: 9 }, (_, i) => {
        const a = (i / 9) * Math.PI * 2;
        return (
          <mesh key={i} position={[Math.cos(a) * 0.1, 0.62 + (i % 3) * 0.12, Math.sin(a) * 0.1]} rotation={[Math.sin(a) * 0.5, a, Math.cos(a) * 0.5]} castShadow>
            <coneGeometry args={[0.09, 0.55, 6]} />
            <Mat color={i % 2 ? "#2f7a55" : "#3d9466"} rough={0.8} />
          </mesh>
        );
      })}
    </group>
  );
}

function Whiteboard({ title, steps }) {
  const tex = useMemo(() => whiteboardTexture(title, steps), [title, steps]);
  useEffect(() => () => tex.dispose(), [tex]);
  return (
    <group>
      <RoundedBox args={[0.04, 1.2, 1.98]} radius={0.015} castShadow>
        <Mat color="#c9ccd6" metal={0.5} rough={0.3} />
      </RoundedBox>
      <mesh position={[0.022, 0, 0]} rotation={[0, Math.PI / 2, 0]} userData={{ noGlow: true }}>
        <planeGeometry args={[1.92, 1.14]} />
        <meshStandardMaterial map={tex} roughness={0.35} emissive="#ffffff" emissiveMap={tex} emissiveIntensity={0.35} />
      </mesh>
      {/* marker tray + markers */}
      <mesh position={[0.06, -0.62, 0]}>
        <boxGeometry args={[0.1, 0.03, 1.4]} />
        <Mat color="#a8abb8" metal={0.4} rough={0.4} />
      </mesh>
      {["#1f4fd1", "#c4302b", "#1d8a4c"].map((c, i) => (
        <mesh key={c} position={[0.07, -0.595, -0.3 + i * 0.18]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.012, 0.012, 0.13, 8]} />
          <Mat color={c} />
        </mesh>
      ))}
    </group>
  );
}

function Corkboard({ photos }) {
  return (
    <group>
      <RoundedBox args={[1.5, 1.05, 0.04]} radius={0.02} castShadow>
        <Mat color="#8a6440" rough={1} />
      </RoundedBox>
      <mesh position={[0, 0, 0.021]}>
        <planeGeometry args={[1.4, 0.95]} />
        <Mat color="#b88a5c" rough={1} />
      </mesh>
      {photos.slice(0, 6).map((src, i) => (
        <Polaroid key={src} src={src} position={[-0.46 + (i % 3) * 0.46, 0.22 - Math.floor(i / 3) * 0.45, 0.03 + i * 0.001]} rot={((i * 37) % 11) / 60 - 0.09} />
      ))}
    </group>
  );
}

function Polaroid({ src, position, rot }) {
  const tex = useImageTexture(src);
  return (
    <group position={position} rotation={[0, 0, rot]}>
      <mesh castShadow>
        <planeGeometry args={[0.38, 0.4]} />
        <Mat color="#f6f3ea" rough={0.9} />
      </mesh>
      <mesh position={[0, 0.03, 0.002]} userData={{ noGlow: true }}>
        <planeGeometry args={[0.33, 0.28]} />
        {tex ? <meshStandardMaterial key={tex.uuid} map={tex} color="#ffffff" roughness={0.8} /> : <Mat key="off" color="#333" />}
      </mesh>
      <mesh position={[0, 0.17, 0.006]}>
        <sphereGeometry args={[0.018, 10, 10]} />
        <Mat color={["#e24a4a", "#3a7be0", "#e0b43a"][Math.abs(Math.round(rot * 100)) % 3]} rough={0.4} />
      </mesh>
    </group>
  );
}

function Trophy({ gold, label }) {
  const plate = useMemo(() => plateTexture(label), [label]);
  const color = gold ? "#f3c24f" : "#cfd6e6";
  const cupProfile = useMemo(
    () => [0, 0.02, 0.05, 0.08, 0.1, 0.11, 0.115].map((r, i) => new THREE.Vector2(r, i * 0.03)),
    []
  );
  return (
    <group>
      <mesh position={[0, 0.03, 0]} castShadow>
        <boxGeometry args={[0.14, 0.06, 0.14]} />
        <Mat color="#1c1714" rough={0.5} />
      </mesh>
      <mesh position={[0, 0.03, 0.071]}>
        <planeGeometry args={[0.11, 0.028]} />
        <meshBasicMaterial map={plate} />
      </mesh>
      <mesh position={[0, 0.11, 0]} castShadow>
        <cylinderGeometry args={[0.012, 0.03, 0.1, 12]} />
        <Mat color={color} metal={0.85} rough={0.28} emissive={color} emissiveIntensity={0.12} />
      </mesh>
      <mesh position={[0, 0.16, 0]} castShadow>
        <latheGeometry args={[cupProfile, 24]} />
        <Mat color={color} metal={0.85} rough={0.28} emissive={color} emissiveIntensity={0.12} side={THREE.DoubleSide} />
      </mesh>
      {[-1, 1].map((s) => (
        <mesh key={s} position={[s * 0.12, 0.25, 0]} rotation={[0, 0, s * 0.3]}>
          <torusGeometry args={[0.035, 0.008, 8, 16, Math.PI]} />
          <Mat color={color} metal={0.85} rough={0.28} emissive={color} emissiveIntensity={0.12} />
        </mesh>
      ))}
    </group>
  );
}

function Book({ title, color, height }) {
  const tex = useMemo(() => spineTexture(title, color), [title, color]);
  return (
    <mesh position={[0, height / 2, 0]} castShadow>
      <boxGeometry args={[0.075, height, 0.2]} />
      {/* +z face shows the spine */}
      <meshStandardMaterial attach="material-0" color={color} />
      <meshStandardMaterial attach="material-1" color={color} />
      <meshStandardMaterial attach="material-2" color="#efe6d2" />
      <meshStandardMaterial attach="material-3" color="#efe6d2" />
      <meshStandardMaterial attach="material-4" map={tex} roughness={0.7} />
      <meshStandardMaterial attach="material-5" color={color} />
    </mesh>
  );
}

function Frame({ src }) {
  const tex = useImageTexture(src);
  return (
    <group>
      <RoundedBox args={[0.24, 0.3, 0.025]} radius={0.008} castShadow>
        <Mat color="#d8c7a8" rough={0.6} />
      </RoundedBox>
      <mesh position={[0, 0, 0.0135]} userData={{ noGlow: true }}>
        <planeGeometry args={[0.19, 0.25]} />
        {tex ? <meshStandardMaterial key={tex.uuid} map={tex} color="#ffffff" roughness={0.6} /> : <Mat key="off" color="#444" />}
      </mesh>
      <mesh position={[0, -0.1, -0.06]} rotation={[0.5, 0, 0]}>
        <boxGeometry args={[0.03, 0.18, 0.01]} />
        <Mat color="#b5a283" />
      </mesh>
    </group>
  );
}

function Neon({ lit }) {
  const tex = useMemo(() => neonTexture("OPEN TO WORK", "#ff5fa2"), []);
  const mat = useRef();
  useFrame(({ clock }) => {
    if (!mat.current) return;
    // occasional tube flicker
    const t = clock.elapsedTime;
    const flicker = Math.sin(t * 37) > 0.97 || (t % 7 > 6.85 && t % 7 < 6.92) ? 0.45 : 1;
    mat.current.opacity = (lit ? 1 : 0.92) * flicker;
  });
  return (
    <group>
      <mesh position={[0, 0, -0.01]}>
        <boxGeometry args={[1.42, 0.4, 0.015]} />
        <meshStandardMaterial color="#0b0d1c" transparent opacity={0.6} roughness={0.2} />
      </mesh>
      <mesh userData={{ noGlow: true }}>
        <planeGeometry args={[1.38, 0.345]} />
        <meshBasicMaterial ref={mat} map={tex} transparent toneMapped={false} depthWrite={false} />
      </mesh>
      <pointLight position={[0, 0, 0.4]} color="#ff5fa2" intensity={1.6} distance={2.6} decay={1.6} />
    </group>
  );
}

// ---------------------------------------------------------------------------
// Camera: intro dolly, fly-to on focus, orbit (limited) when in overview
// ---------------------------------------------------------------------------
function CameraDirector({ focus, reduceMotion, onIntroDone, isMobile }) {
  const { camera, controls } = useThree();
  const look = useRef(new THREE.Vector3(...OVERVIEW.target));
  const tmp = useRef({ p: new THREE.Vector3(), t: new THREE.Vector3() });
  const introDone = useRef(false);
  const returning = useRef(false);

  useEffect(() => {
    camera.position.set(9.5, 7, 11);
    camera.lookAt(...OVERVIEW.target);
  }, [camera]);

  useFrame((_, dt) => {
    if (!controls) return;
    const view = viewFor(focus?.split(":")[0], isMobile);
    const flying = !introDone.current || focus || returning.current;
    if (!flying) return;

    const l = reduceMotion ? 60 : introDone.current ? 3.2 : 1.6;
    const k = 1 - Math.exp(-l * dt);
    const { p, t } = tmp.current;
    p.set(...view.pos);
    t.set(...view.target);
    camera.position.lerp(p, k);
    look.current.lerp(t, k);
    camera.lookAt(look.current);
    controls.enabled = false;

    const arrived = camera.position.distanceTo(p) < 0.03;
    if (!focus && arrived) {
      controls.target.copy(look.current);
      controls.enabled = true;
      returning.current = false;
      controls.update();
      if (!introDone.current) {
        introDone.current = true;
        onIntroDone?.();
      }
    }
  });

  useEffect(() => {
    if (!controls) return;
    if (!focus) returning.current = true;
  }, [focus, controls]);

  return null;
}

function Lights({ ready }) {
  const lamp = useRef();
  const fill = useRef();
  useFrame(({ clock }, dt) => {
    const t = clock.elapsedTime;
    // lamp flickers on during the intro, then holds steady
    const on = t < 0.6 ? 0 : t < 1.3 ? (Math.sin(t * 60) > 0 ? 1 : 0.15) : 1;
    if (lamp.current) lamp.current.intensity += (on * 9 - lamp.current.intensity) * Math.min(1, dt * 12);
    if (fill.current) fill.current.intensity += ((ready ? 0.9 : 0.6) - fill.current.intensity) * Math.min(1, dt * 3);
  });
  return (
    <>
      <ambientLight ref={fill} intensity={0.6} color="#8f97ff" />
      <hemisphereLight args={["#8a92e0", "#2a2036", 0.9]} />
      {/* monitor glow */}
      <pointLight position={[0.4, 1.3, -2.25]} color="#7da2ff" intensity={1.6} distance={2.4} decay={1.5} />
      {/* LED strip wash */}
      <pointLight position={[0, 2.9, -2.6]} color="#33c2cc" intensity={1.4} distance={4} decay={1.4} />
      <pointLight position={[-2.6, 2.9, 0.5]} color="#7a57db" intensity={1.4} distance={4.5} decay={1.4} />
      <directionalLight position={[4, 6, 5]} intensity={0.7} color="#c8ceff" />
      {/* picture light over the trophy shelves */}
      <pointLight position={[-2.35, 2.3, -1.35]} intensity={3} distance={2.4} decay={1.3} color="#ffe0a8" />
      <Lamp lightRef={lamp} />
    </>
  );
}

// ---------------------------------------------------------------------------
// Shift the rendered view so the focused object isn't hidden behind the detail panel
function ViewShift({ panelOpen, isMobile }) {
  const { camera, size } = useThree();
  const cur = useRef({ x: 0, y: 0 });
  useFrame((_, dt) => {
    const tx = panelOpen && !isMobile ? 200 : 0;
    const ty = panelOpen && isMobile ? size.height * 0.22 : 0;
    const k = 1 - Math.exp(-6 * dt);
    cur.current.x += (tx - cur.current.x) * k;
    cur.current.y += (ty - cur.current.y) * k;
    if (Math.abs(cur.current.x) < 0.5 && Math.abs(cur.current.y) < 0.5 && !tx && !ty) {
      if (camera.view?.enabled) camera.clearViewOffset();
      return;
    }
    camera.setViewOffset(size.width, size.height, cur.current.x, cur.current.y, size.width, size.height);
  });
  return null;
}

export default function Room({ data, focus, hovered, setHovered, onSelect, onReady, reduceMotion, isMobile, panelOpen, monitorIndex, boardIndex }) {
  const { projects, achievements, posts, photos, profile } = data;
  const boardProject = data.boardProjects[boardIndex] || data.boardProjects[0];
  const satark = projects.find((p) => p.video);
  const [introDone, setIntroDone] = useState(false);

  const common = { hovered, setHovered, onSelect };
  const focusKind = focus?.split(":")[0];

  return (
    <Canvas
      shadows
      dpr={[1, 1.75]}
      camera={{ fov: isMobile ? 50 : 36, near: 0.05, far: 60, position: [9.5, 7, 11] }}
      gl={{ antialias: true, toneMapping: THREE.ACESFilmicToneMapping, toneMappingExposure: 1.4 }}
      onCreated={() => requestAnimationFrame(() => onReady?.())}
      onPointerMissed={() => focus && onSelect(null)}
    >
      <color attach="background" args={["#05061a"]} />
      <fog attach="fog" args={["#05061a", 14, 30]} />

      {/* local reflection environment (no network fetch) so metals and screens catch highlights */}
      <Environment resolution={128} frames={1} environmentIntensity={1.4}>
        <Lightformer form="rect" intensity={2} color="#7a57db" position={[0, 4, -4]} scale={[8, 1, 1]} />
        <Lightformer form="rect" intensity={1.5} color="#33c2cc" position={[-5, 3, 0]} rotation-y={Math.PI / 2} scale={[8, 1, 1]} />
        <Lightformer form="circle" intensity={3} color="#ffbf7a" position={[2, 2, 3]} scale={1.5} />
      </Environment>

      <Lights ready={introDone} />
      <OrbitControls
        makeDefault
        enablePan={false}
        enableDamping
        dampingFactor={0.08}
        minDistance={4.5}
        maxDistance={isMobile ? 18 : 11}
        minPolarAngle={0.55}
        maxPolarAngle={1.3}
        minAzimuthAngle={0.05}
        maxAzimuthAngle={1.35}
        rotateSpeed={0.5}
      />
      <CameraDirector focus={focus} reduceMotion={reduceMotion} isMobile={isMobile} onIntroDone={() => setIntroDone(true)} />

      <Shell />
      <Desk />
      <Plant position={[-2.45, 0, 2.35]} />
      <Plant position={[2.55, 0, -2.5]} />

      <Interactive id="monitor" {...common} active={focusKind === "monitor"}>
        <Monitor imageUrl={projects[monitorIndex]?.image} />
      </Interactive>

      <Interactive id="phone" {...common} position={[1.48, 0.93, -2.3]} rotation={[-0.35, -0.25, 0]} active={focusKind === "phone"}>
        <Phone poster={satark?.poster} video={satark?.video} playing={focusKind === "phone"} />
      </Interactive>

      <Interactive id="frame" {...common} position={[-0.64, 0.93, -2.5]} rotation={[-0.08, 0.35, 0]} active={focusKind === "frame"}>
        <Frame src={profile} />
      </Interactive>

      {/* wall shelf with blog posts as books */}
      <mesh position={[0.05, 2.04, -2.88]} castShadow receiveShadow>
        <boxGeometry args={[1.7, 0.04, 0.24]} />
        <Mat color="#5b4636" rough={0.6} />
      </mesh>
      {posts.map((p, i) => (
        <Interactive key={p.id} id={`books:${i}`} {...common} position={[-0.6 + i * 0.1, 2.06, -2.86]} rotation={[0, 0, i === posts.length - 1 ? 0.18 : 0]} active={focus === `books:${i}`}>
          <Book title={p.title.split(":")[0]} color={["#7a57db", "#2f6f8f", "#a8433d", "#3d7a55", "#b07a2a", "#4a4f8a"][i % 6]} height={0.3 + ((i * 7) % 5) * 0.012} />
        </Interactive>
      ))}
      <group position={[0.62, 2.06, -2.86]}>
        <mesh position={[0, 0.07, 0]} castShadow>
          <cylinderGeometry args={[0.06, 0.05, 0.14, 16]} />
          <Mat color="#e7e2f2" />
        </mesh>
        <mesh position={[0, 0.2, 0]} castShadow>
          <icosahedronGeometry args={[0.1, 0]} />
          <Mat color="#3d9466" rough={0.8} />
        </mesh>
      </group>

      {/* trophy shelves on the left wall */}
      {[1.32, 1.82].map((y) => (
        <mesh key={y} position={[-2.86, y, -1.35]} castShadow receiveShadow>
          <boxGeometry args={[0.26, 0.04, 1.6]} />
          <Mat color="#5b4636" rough={0.6} />
        </mesh>
      ))}
      {achievements.map((a, i) => (
        <Interactive
          key={a.job}
          id={`trophies:${i}`}
          {...common}
          position={[-2.84, i < 3 ? 1.84 : 1.34, -1.95 + (i % 3) * 0.6]}
          rotation={[0, Math.PI / 2, 0]}
          active={focus === `trophies:${i}`}
        >
          <Trophy gold={a.gold} label={a.short} />
        </Interactive>
      ))}

      <Interactive id="whiteboard" {...common} position={[-2.96, 1.55, 0.9]} active={focusKind === "whiteboard"}>
        <Whiteboard title={`How ${boardProject.title.split(" — ")[0].split(" (")[0]} works`} steps={boardProject.pipeline} />
      </Interactive>

      <Interactive id="corkboard" {...common} position={[2.05, 1.6, -2.97]} active={focusKind === "corkboard"}>
        <Corkboard photos={photos} />
      </Interactive>

      <Interactive id="neon" {...common} position={[2.05, 2.5, -2.955]} active={focusKind === "neon"}>
        <Neon lit={hovered === "neon"} />
      </Interactive>

      <ViewShift panelOpen={panelOpen} isMobile={isMobile} />
      <ShadowSetup />
    </Canvas>
  );
}

// Make every mesh cast/receive shadows without annotating each one
function ShadowSetup() {
  const { scene } = useThree();
  useEffect(() => {
    const id = setTimeout(() => {
      scene.traverse((o) => {
        if (o.isMesh && !o.material?.transparent) {
          o.castShadow = true;
          o.receiveShadow = true;
        }
      });
    }, 300);
    return () => clearTimeout(id);
  }, [scene]);
  return null;
}
