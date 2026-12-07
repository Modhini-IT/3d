import { useEffect, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import "./App.css";

type V3 = [number, number, number];

interface Employee {
  id: string;
  name: string;
  role: string;
  team: string;
  email: string;
  status: string;
  x: number;
  z: number;
  color: string;
}

// EMPLOYEE DATA

const employees: Employee[] = [
  {
    id: "A01",
    name: "Aarav",
    role: "Frontend Developer",
    team: "Engineering",
    email: "aarav@example.com",
    status: "Available",
    x: -5,
    z: -4,
    color: "#356c83",
  },
  {
    id: "A02",
    name: "Diya",
    role: "UI/UX Designer",
    team: "Design",
    email: "diya@example.com",
    status: "In focus",
    x: -2,
    z: -4,
    color: "#a36d79",
  },
  {
    id: "A03",
    name: "Kavin",
    role: "Backend Developer",
    team: "Engineering",
    email: "kavin@example.com",
    status: "Available",
    x: 2,
    z: -4,
    color: "#567b58",
  },
  {
    id: "A04",
    name: "Meera",
    role: "Product Manager",
    team: "Product",
    email: "meera@example.com",
    status: "In meeting",
    x: 5,
    z: -4,
    color: "#9a7851",
  },
  {
    id: "B01",
    name: "Nila",
    role: "QA Engineer",
    team: "Engineering",
    email: "nila@example.com",
    status: "Available",
    x: -5,
    z: 1,
    color: "#7274a4",
  },
  {
    id: "B02",
    name: "Rohan",
    role: "Data Analyst",
    team: "Analytics",
    email: "rohan@example.com",
    status: "Available",
    x: -2,
    z: 1,
    color: "#4e8580",
  },
  {
    id: "B03",
    name: "Tara",
    role: "HR Manager",
    team: "People",
    email: "tara@example.com",
    status: "In focus",
    x: 2,
    z: 1,
    color: "#bd805f",
  },
  {
    id: "B04",
    name: "Vikram",
    role: "Tech Lead",
    team: "Engineering",
    email: "vikram@example.com",
    status: "Available",
    x: 5,
    z: 1,
    color: "#465b77",
  },
];

// REUSABLE BOX COMPONENT

function Box({
  p = [0, 0, 0],
  size,
  color,
}: {
  p?: V3;
  size: V3;
  color: string;
}) {
  return (
    <mesh position={p} castShadow receiveShadow>
      <boxGeometry args={size} />
      <meshStandardMaterial color={color} roughness={0.8} />
    </mesh>
  );
}

// DESK

function Desk() {
  return (
    <group>
      <Box
        p={[0, 0.75, 0]}
        size={[1.8, 0.1, 0.85]}
        color="#b99269"
      />

      {[-0.78, 0.78].flatMap((x) =>
        [-0.34, 0.34].map((z) => (
          <Box
            key={`${x}-${z}`}
            p={[x, 0.35, z]}
            size={[0.065, 0.7, 0.065]}
            color="#303a40"
          />
        ))
      )}

      {/* Drawer */}

      <Box
        p={[0.55, 0.4, 0]}
        size={[0.35, 0.55, 0.62]}
        color="#ded8cd"
      />

      <Box
        p={[0.55, 0.51, 0.32]}
        size={[0.2, 0.025, 0.035]}
        color="#555e64"
      />
    </group>
  );
}

// CHAIR

function Chair() {
  return (
    <group position={[0, 0, 0.92]}>
      <Box
        p={[0, 0.44, 0]}
        size={[0.55, 0.1, 0.55]}
        color="#35434b"
      />

      <Box
        p={[0, 0.73, 0.26]}
        size={[0.55, 0.49, 0.1]}
        color="#35434b"
      />

      <mesh position={[0, 0.23, 0]} castShadow>
        <cylinderGeometry args={[0.055, 0.055, 0.36, 12]} />
        <meshStandardMaterial color="#3c4248" />
      </mesh>

      {Array.from({ length: 5 }, (_, i) => (
        <group key={i} rotation={[0, (i * Math.PI * 2) / 5, 0]}>
          <Box
            p={[0, 0.07, 0.16]}
            size={[0.045, 0.045, 0.34]}
            color="#333c43"
          />

          <mesh position={[0, 0.045, 0.32]}>
            <sphereGeometry args={[0.045, 10, 8]} />
            <meshStandardMaterial color="#242a2e" />
          </mesh>
        </group>
      ))}
    </group>
  );
}

// COMPUTER

function Computer() {
  return (
    <group position={[0, 0.8, -0.2]}>
      {/* Monitor */}

      <Box
        p={[0, 0.34, 0]}
        size={[0.72, 0.43, 0.06]}
        color="#202b33"
      />

      {/* Screen */}

      <mesh position={[0, 0.34, 0.032]}>
        <planeGeometry args={[0.66, 0.37]} />
        <meshBasicMaterial color="#88b9d0" />
      </mesh>

      {/* Stand */}

      <Box
        p={[0, 0.1, 0]}
        size={[0.07, 0.19, 0.08]}
        color="#424b52"
      />

      <Box
        p={[0, 0.02, 0]}
        size={[0.29, 0.04, 0.19]}
        color="#303940"
      />

      {/* Keyboard */}

      <Box
        p={[0, 0.025, 0.39]}
        size={[0.5, 0.04, 0.15]}
        color="#28333b"
      />

      {/* Mouse */}

      <Box
        p={[0.38, 0.025, 0.39]}
        size={[0.09, 0.045, 0.14]}
        color="#28333b"
      />
    </group>
  );
}

// EMPLOYEE AVATAR

function Avatar({ color }: { color: string }) {
  return (
    <group position={[0, 0, 0.88]}>
      {/* Head */}

      <mesh position={[0, 1.21, 0]} castShadow>
        <sphereGeometry args={[0.145, 20, 16]} />
        <meshStandardMaterial color="#b98662" />
      </mesh>

      {/* Hair */}

      <mesh position={[0, 1.29, 0.015]}>
        <sphereGeometry
          args={[0.149, 20, 12, 0, Math.PI * 2, 0, Math.PI * 0.48]}
        />
        <meshStandardMaterial color="#302722" />
      </mesh>

      {/* Body */}

      <Box
        p={[0, 0.87, 0]}
        size={[0.34, 0.42, 0.25]}
        color={color}
      />

      {/* Arms and legs */}

      {[-1, 1].map((s) => (
        <group key={s}>
          <Box
            p={[s * 0.21, 0.86, -0.08]}
            size={[0.1, 0.12, 0.33]}
            color={color}
          />

          <Box
            p={[s * 0.09, 0.56, -0.2]}
            size={[0.13, 0.14, 0.36]}
            color="#34414c"
          />

          <Box
            p={[s * 0.09, 0.29, -0.33]}
            size={[0.13, 0.4, 0.14]}
            color="#34414c"
          />

          <Box
            p={[s * 0.09, 0.07, -0.39]}
            size={[0.15, 0.12, 0.24]}
            color="#242a2e"
          />
        </group>
      ))}
    </group>
  );
}

// WORKSTATION

function Workstation({ employee }: { employee: Employee }) {
  return (
    <group
      position={[employee.x, 0, employee.z]}
      userData={{ employeeId: employee.id }}
    >
      <Desk />
      <Chair />
      <Computer />
      <Avatar color={employee.color} />

      {/* Employee status indicator */}

      <mesh position={[0.77, 0.86, 0.3]}>
        <boxGeometry args={[0.17, 0.025, 0.1]} />
        <meshStandardMaterial
          color={
            employee.status === "Available" ? "#3eac74" : "#d6a34f"
          }
          emissive={
            employee.status === "Available" ? "#287346" : "#79561c"
          }
          emissiveIntensity={0.35}
        />
      </mesh>
    </group>
  );
}

// PLANTS

function Plant({ p }: { p: V3 }) {
  return (
    <group position={p}>
      <mesh position={[0, 0.24, 0]} castShadow>
        <cylinderGeometry args={[0.24, 0.18, 0.48, 16]} />
        <meshStandardMaterial color="#b4a18b" />
      </mesh>

      {Array.from({ length: 7 }, (_, i) => (
        <mesh
          key={i}
          position={[
            Math.cos(i * 2.4) * 0.19,
            0.66 + (i % 3) * 0.1,
            Math.sin(i * 2.4) * 0.19,
          ]}
          rotation={[0.4 * Math.sin(i), i, 0.5 * Math.cos(i)]}
          castShadow
        >
          <sphereGeometry args={[0.19, 12, 10]} />
          <meshStandardMaterial
            color={i % 2 ? "#507d53" : "#365b43"}
          />
        </mesh>
      ))}
    </group>
  );
}

// COMPLETE OFFICE ENVIRONMENT

function Office() {
  return (
    <>
      {/* Floor */}

      <Box
        p={[0, -0.1, 0]}
        size={[15, 0.2, 15]}
        color="#c6bdab"
      />

      {/* Floor tile lines */}

      {Array.from({ length: 14 }, (_, i) => (
        <mesh
          key={i}
          position={[-7 + i, 0.002, 0]}
          rotation={[-Math.PI / 2, 0, 0]}
        >
          <planeGeometry args={[0.012, 15]} />
          <meshBasicMaterial color="#a9a193" />
        </mesh>
      ))}

      {/* Back wall */}

      <Box
        p={[0, 1.5, -7.5]}
        size={[15, 3, 0.2]}
        color="#ece8de"
      />

      {/* Left wall */}

      <Box
        p={[-7.5, 1.5, 0]}
        size={[0.2, 3, 15]}
        color="#e4e1d7"
      />

      {/* Right wall and windows */}

      <Box
        p={[7.5, 0.45, 0]}
        size={[0.2, 0.9, 15]}
        color="#e4e1d7"
      />

      <Box
        p={[7.5, 2.8, 0]}
        size={[0.2, 0.4, 15]}
        color="#e4e1d7"
      />

      {[-7.4, -4.5, -1.5, 1.5, 4.5, 7.4].map((z) => (
        <Box
          key={z}
          p={[7.5, 1.75, z]}
          size={[0.15, 1.8, 0.09]}
          color="#68777a"
        />
      ))}

      {/* Glass windows */}

      <mesh
        position={[7.5, 1.75, 0]}
        rotation={[0, -Math.PI / 2, 0]}
      >
        <planeGeometry args={[14.8, 1.7]} />
        <meshStandardMaterial
          color="#b6dce7"
          transparent
          opacity={0.22}
          depthWrite={false}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Front wall with entrance */}

      <Box
        p={[-4.3, 1.5, 7.5]}
        size={[6.4, 3, 0.2]}
        color="#e4e1d7"
      />

      <Box
        p={[4.3, 1.5, 7.5]}
        size={[6.4, 3, 0.2]}
        color="#e4e1d7"
      />

      <Box
        p={[0, 2.75, 7.5]}
        size={[2.2, 0.5, 0.2]}
        color="#e4e1d7"
      />

      {/* Whiteboard */}

      <Box
        p={[0, 1.7, -7.36]}
        size={[3.4, 1.4, 0.08]}
        color="#526d70"
      />

      <Box
        p={[0, 1.7, -7.3]}
        size={[3.2, 1.2, 0.04]}
        color="#f1f0e8"
      />

      <Box
        p={[-0.8, 1.9, -7.27]}
        size={[1.05, 0.055, 0.02]}
        color="#729197"
      />

      {/* Employee workstations */}

      {employees.map((employee) => (
        <Workstation key={employee.id} employee={employee} />
      ))}

      {/* Corner plants */}

      <Plant p={[-6.65, 0, -6.65]} />
      <Plant p={[6.65, 0, -6.65]} />
      <Plant p={[-6.65, 0, 6.65]} />
      <Plant p={[6.65, 0, 6.65]} />

      {/* Lounge carpet */}

      <Box
        p={[-4, 0.025, 5.9]}
        size={[3.6, 0.04, 2.1]}
        color="#aab9b3"
      />

      {/* Sofa */}

      <Box
        p={[-4, 0.35, 6.4]}
        size={[2.4, 0.45, 0.75]}
        color="#778c89"
      />

      <Box
        p={[-4, 0.72, 6.73]}
        size={[2.4, 0.65, 0.15]}
        color="#778c89"
      />

      {/* Coffee table */}

      <Box
        p={[-4, 0.39, 5.1]}
        size={[1.1, 0.09, 0.55]}
        color="#b99269"
      />

      <Box
        p={[-4, 0.18, 5.1]}
        size={[0.12, 0.36, 0.12]}
        color="#414d50"
      />

      {/* Reception desk */}

      <Box
        p={[5.9, 0.5, 5.8]}
        size={[1.6, 1, 1]}
        color="#b99269"
      />

      <Box
        p={[5.9, 1.03, 5.8]}
        size={[1.7, 0.09, 1.1]}
        color="#e4ded1"
      />

      {/* Lighting */}

      <ambientLight intensity={0.65} />

      <hemisphereLight
        args={["#f7f3e7", "#a5a29b", 1.25]}
      />

      <directionalLight
        position={[4, 9, 4]}
        intensity={2.2}
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
        shadow-camera-left={-11}
        shadow-camera-right={11}
        shadow-camera-top={11}
        shadow-camera-bottom={-11}
        shadow-bias={-0.0002}
      />

      <directionalLight
        position={[-5, 5, -4]}
        intensity={0.5}
      />
    </>
  );
}

// COLLISION DETECTION

const obstacles = [
  ...employees.flatMap((e) => [
    {
      x: e.x,
      z: e.z,
      hx: 0.9,
      hz: 0.425,
    },
    {
      x: e.x,
      z: e.z + 0.92,
      hx: 0.3,
      hz: 0.33,
    },
  ]),

  ...[-6.65, 6.65].flatMap((x) =>
    [-6.65, 6.65].map((z) => ({
      x,
      z,
      hx: 0.4,
      hz: 0.4,
    }))
  ),

  { x: -4, z: 6.4, hx: 1.2, hz: 0.45 },
  { x: -4, z: 5.1, hx: 0.55, hz: 0.275 },
  { x: 5.9, z: 5.8, hx: 0.85, hz: 0.55 },
];

function blocked(x: number, z: number) {
  const radius = 0.23;

  return (
    Math.abs(x) > 7.1 ||
    Math.abs(z) > 7.1 ||
    obstacles.some((o) => {
      const dx = Math.max(Math.abs(x - o.x) - o.hx, 0);
      const dz = Math.max(Math.abs(z - o.z) - o.hz, 0);

      return dx * dx + dz * dz < radius * radius;
    })
  );
}

// FIRST PERSON PLAYER CONTROLS

interface PlayerProps {
  onSelect: (employee: Employee) => void;
  onLock: (value: boolean) => void;
  onError: (message: string) => void;
}

function Player({ onSelect, onLock, onError }: PlayerProps) {
  const { camera, gl, scene } = useThree();

  const keys = useRef(new Set<string>());
  const locked = useRef(false);

  const angles = useRef(new THREE.Euler(0, 0, 0, "YXZ"));
  const ray = useRef(new THREE.Raycaster());

  useEffect(() => {
    const canvas = gl.domElement;

    const lock = () => {
      locked.current = document.pointerLockElement === canvas;

      onLock(locked.current);
      keys.current.clear();
    };

    const fail = () => {
      onError("Mouse lock was blocked. Click Resume to try again.");
    };

    // Mouse movement

    const move = (e: MouseEvent) => {
      if (!locked.current) return;

      angles.current.setFromQuaternion(camera.quaternion, "YXZ");

      angles.current.y -= e.movementX * 0.002;

      angles.current.x = THREE.MathUtils.clamp(
        angles.current.x - e.movementY * 0.002,
        -Math.PI / 2 + 0.02,
        Math.PI / 2 - 0.02
      );

      camera.quaternion.setFromEuler(angles.current);
    };

    // Select employees using raycasting

    const select = () => {
      ray.current.setFromCamera(
        new THREE.Vector2(0, 0),
        camera
      );

      ray.current.far = 4;

      const hit = ray.current.intersectObjects(
        scene.children,
        true
      )[0];

      let object: THREE.Object3D | null =
        hit?.object ?? null;

      while (object) {
        const employee = employees.find(
          (e) => e.id === object?.userData.employeeId
        );

        if (employee) {
          document.exitPointerLock();
          onSelect(employee);
          return;
        }

        object = object.parent;
      }
    };

    // Mouse click

    const click = () => {
      if (locked.current) {
        select();
      } else {
        try {
          const result = canvas.requestPointerLock();

          if (result) result.catch(fail);
        } catch {
          fail();
        }
      }
    };

    // Keyboard input

    const down = (e: KeyboardEvent) => {
      if (!locked.current) return;

      const key = e.key.toLowerCase();

      if (
        [
          "w",
          "a",
          "s",
          "d",
          "arrowup",
          "arrowdown",
          "arrowleft",
          "arrowright",
          "shift",
          "e",
        ].includes(key)
      ) {
        e.preventDefault();
        keys.current.add(key);
      }

      if (key === "e" && !e.repeat) {
        select();
      }
    };

    const up = (e: KeyboardEvent) => {
      keys.current.delete(e.key.toLowerCase());
    };

    const blur = () => {
      keys.current.clear();
    };

    document.addEventListener("pointerlockchange", lock);
    document.addEventListener("pointerlockerror", fail);
    document.addEventListener("mousemove", move);

    window.addEventListener("keydown", down);
    window.addEventListener("keyup", up);
    window.addEventListener("blur", blur);

    canvas.addEventListener("click", click);

    return () => {
      document.removeEventListener("pointerlockchange", lock);
      document.removeEventListener("pointerlockerror", fail);
      document.removeEventListener("mousemove", move);

      window.removeEventListener("keydown", down);
      window.removeEventListener("keyup", up);
      window.removeEventListener("blur", blur);

      canvas.removeEventListener("click", click);
    };
  }, [camera, gl, scene, onSelect, onLock, onError]);

  // Update player position every frame

  useFrame((_, dt) => {
    if (!locked.current) return;

    const k = keys.current;

    const forward =
      Number(k.has("w") || k.has("arrowup")) -
      Number(k.has("s") || k.has("arrowdown"));

    const side =
      Number(k.has("d") || k.has("arrowright")) -
      Number(k.has("a") || k.has("arrowleft"));

    if (!forward && !side) return;

    angles.current.setFromQuaternion(camera.quaternion, "YXZ");

    const yaw = angles.current.y;
    const length = Math.hypot(forward, side);

    const speed =
      ((k.has("shift") ? 4.5 : 2.6) * Math.min(dt, 0.05)) /
      length;

    const dx =
      (side * Math.cos(yaw) - forward * Math.sin(yaw)) *
      speed;

    const dz =
      (-side * Math.sin(yaw) - forward * Math.cos(yaw)) *
      speed;

    if (!blocked(camera.position.x + dx, camera.position.z)) {
      camera.position.x += dx;
    }

    if (!blocked(camera.position.x, camera.position.z + dz)) {
      camera.position.z += dz;
    }

    camera.position.y = 1.65;
  });

  return null;
}

// MAIN APPLICATION

export default function App() {
  const [selected, setSelected] = useState<Employee | null>(null);
  const [locked, setLocked] = useState(false);
  const [error, setError] = useState("");

  const start = () => {
    setSelected(null);
    setError("");

    const canvas = document.querySelector("canvas");

    try {
      const result = canvas?.requestPointerLock();

      if (result) {
        result.catch(() =>
          setError("Mouse lock was blocked. Try again.")
        );
      }
    } catch {
      setError("Mouse lock was blocked. Try again.");
    }
  };

  return (
    <main className="office-app">
      <Canvas
        shadows
        camera={{
          position: [0, 1.65, 6.4],
          fov: 75,
          near: 0.05,
          far: 80,
        }}
        dpr={[1, 1.5]}
      >
        <color attach="background" args={["#dbe7eb"]} />

        <Office />

        <Player
          onSelect={setSelected}
          onLock={setLocked}
          onError={setError}
        />
      </Canvas>

      {/* Header */}

      <header className="hud">
        <div className="brand">
          <span className="brand-dot" />
          WORKSPACE
          <span className="muted">/ FLOOR 01</span>
        </div>

        <div className="hud-right">
          8 employees • {locked ? "Exploring" : "Paused"}
        </div>
      </header>

      {/* Crosshair */}

      {locked && (
        <>
          <div className="crosshair" />

          <div className="hint">
            Aim at a person or workstation · Click or E to inspect
          </div>
        </>
      )}

      {/* Welcome screen */}

      {!locked && !selected && (
        <div className="welcome">
          <div className="eyebrow">VIRTUAL OFFICE</div>

          <h1>Explore the workspace.</h1>

          <p>
            Walk around the office and select a colleague to view
            their profile.
          </p>

          <button onClick={start}>
            Enter / resume workspace →
          </button>

          {error && <p className="error">{error}</p>}

          <div className="controls">
            <span>W A S D · Walk</span>
            <span>Mouse · Look</span>
            <span>Esc · Pause</span>
          </div>
        </div>
      )}

      {/* Employee details sidebar */}

      {selected && (
        <aside className="profile">
          <div className="profile-top">
            <span>EMPLOYEE DIRECTORY</span>

            <button
              className="close"
              onClick={() => setSelected(null)}
            >
              ×
            </button>
          </div>

          <div
            className="initial"
            style={{ background: selected.color }}
          >
            {selected.name[0]}
          </div>

          <h2>{selected.name}</h2>
          <p>{selected.role}</p>

          <div className="status">
            <i
              style={{
                background:
                  selected.status === "Available"
                    ? "#4ab67b"
                    : "#e0ad52",
              }}
            />

            {selected.status}
          </div>

          <dl>
            <dt>Team</dt>
            <dd>{selected.team}</dd>

            <dt>Workstation</dt>
            <dd>{selected.id}</dd>

            <dt>Email</dt>
            <dd>{selected.email}</dd>
          </dl>

          <button onClick={start}>Resume exploring →</button>

          <small>Sample employee data</small>
        </aside>
      )}

      {/* Footer */}

      <footer className="footer">
        <span>WASD / ARROWS — MOVE</span>
        <span>SHIFT — RUN</span>
        <span>ESC — RELEASE MOUSE</span>
      </footer>
    </main>
  );
}