import { useEffect, useRef } from "react";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import {
  AmbientLight,
  BoxGeometry,
  CanvasTexture,
  Color,
  CylinderGeometry,
  DoubleSide,
  Group,
  Mesh,
  MeshBasicMaterial,
  MeshStandardMaterial,
  PerspectiveCamera,
  PlaneGeometry,
  RingGeometry,
  Scene,
  Sprite,
  SpriteMaterial,
  Texture,
  WebGLRenderer,
} from "three";
import type { Material, Object3D } from "three";
import type { YubiKeyDevice } from "../../../shared/types";

function disposeMaterial(material: Material) {
  for (const value of Object.values(material)) {
    if (value instanceof Texture) {
      value.dispose();
    }
  }
  material.dispose();
}

function disposeObject(object: Object3D) {
  object.traverse((child) => {
    if (child instanceof Mesh) {
      child.geometry.dispose();
      if (Array.isArray(child.material)) {
        child.material.forEach(disposeMaterial);
      } else {
        disposeMaterial(child.material);
      }
    }
    if (child instanceof Sprite) {
      if (Array.isArray(child.material)) {
        child.material.forEach(disposeMaterial);
      } else {
        disposeMaterial(child.material);
      }
    }
  });
}

function makeLabelTexture(text: string): Texture {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 160;
  const context = canvas.getContext("2d");
  if (context) {
    context.clearRect(0, 0, canvas.width, canvas.height);
    context.fillStyle = "#f6f3ea";
    context.font = "600 42px Inter, sans-serif";
    context.fillText(text, 20, 78);
    context.fillStyle = "#a8acb3";
    context.font = "400 28px JetBrains Mono, monospace";
    context.fillText("live hardware viewport", 20, 124);
  }
  const texture = new CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

function createYubiKeyModel(device?: YubiKeyDevice | null): Group {
  const group = new Group();
  const modelName = `${device?.model ?? ""} ${device?.formFactor ?? ""}`.toLowerCase();
  const isUsbC = modelName.includes("5c") || modelName.includes("usb-c") || modelName.includes("c bio");
  const isNano = modelName.includes("nano");
  const hasNfc = modelName.includes("nfc");
  const isBio = modelName.includes("bio");

  const bodyWidth = isNano ? 1.1 : isBio ? 2.0 : 1.65;
  const bodyHeight = isNano ? 1.25 : isBio ? 3.8 : 4.25;
  const bodyDepth = isNano ? 0.18 : 0.28;
  const body = new Mesh(
    new BoxGeometry(bodyWidth, bodyHeight, bodyDepth, 8, 12, 1),
    new MeshStandardMaterial({
      color: new Color("#151920"),
      metalness: 0.15,
      roughness: 0.48,
    }),
  );
  body.castShadow = true;
  body.receiveShadow = true;
  group.add(body);

  const connector = new Mesh(
    new BoxGeometry(isUsbC ? 0.72 : 1.18, isUsbC ? 0.5 : 0.64, bodyDepth * 0.74),
    new MeshStandardMaterial({
      color: new Color("#343944"),
      metalness: 0.65,
      roughness: 0.32,
    }),
  );
  connector.position.y = bodyHeight / 2 + 0.28;
  group.add(connector);

  if (!isNano) {
    const hole = new Mesh(
      new RingGeometry(0.28, 0.44, 48),
      new MeshBasicMaterial({
        color: new Color("#252B35"),
        side: DoubleSide,
      }),
    );
    hole.position.set(0, bodyHeight * 0.24, bodyDepth / 2 + 0.006);
    group.add(hole);
  }

  const touch = new Mesh(
    new CylinderGeometry(isBio ? 0.4 : 0.28, isBio ? 0.4 : 0.28, 0.018, 48),
    new MeshStandardMaterial({
      color: isBio ? new Color("#0A0B0D") : new Color("#D6A23A"),
      emissive: isBio ? new Color("#22252C") : new Color("#D6A23A"),
      emissiveIntensity: isBio ? 0.18 : 0.82,
      metalness: 0.2,
      roughness: 0.36,
    }),
  );
  touch.rotation.x = Math.PI / 2;
  touch.position.set(0, isNano ? 0 : -0.72, bodyDepth / 2 + 0.02);
  group.add(touch);

  if (!isBio && !isNano) {
    const contactGrid = new Group();
    for (let index = 0; index < 4; index += 1) {
      const pad = new Mesh(
        new BoxGeometry(0.25, 0.22, 0.02),
        new MeshBasicMaterial({ color: new Color("#B58225") }),
      );
      pad.position.set(index % 2 === 0 ? -0.17 : 0.17, index < 2 ? -0.58 : -0.9, bodyDepth / 2 + 0.034);
      contactGrid.add(pad);
    }
    group.add(contactGrid);
  }

  if (hasNfc) {
    const nfcRing = new Mesh(
      new RingGeometry(1.75, 1.77, 96),
      new MeshBasicMaterial({
        color: new Color("#D6A23A"),
        opacity: 0.42,
        side: DoubleSide,
        transparent: true,
      }),
    );
    nfcRing.rotation.x = Math.PI / 2.6;
    nfcRing.position.z = -0.12;
    group.add(nfcRing);
  }

  const label = new Sprite(
    new SpriteMaterial({
      map: makeLabelTexture(device?.model ?? "YubiKey"),
      opacity: 0.92,
      transparent: true,
    }),
  );
  label.position.set(-2.1, -1.9, 0.2);
  label.scale.set(2.1, 0.65, 1);
  group.add(label);

  group.rotation.set(-0.4, 0.35, -0.12);
  return group;
}

export function YubiKeyViewport({ device }: { device?: YubiKeyDevice | null }) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) {
      return;
    }

    const scene = new Scene();
    scene.background = new Color("#090A0D");
    const camera = new PerspectiveCamera(38, container.clientWidth / container.clientHeight, 0.1, 100);
    camera.position.set(0, 0.1, 8.4);

    const renderer = new WebGLRenderer({ antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    container.appendChild(renderer.domElement);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enablePan = false;
    controls.enableDamping = true;
    controls.maxDistance = 10;
    controls.minDistance = 6;
    controls.maxPolarAngle = Math.PI * 0.68;
    controls.minPolarAngle = Math.PI * 0.32;

    const model = createYubiKeyModel(device);
    scene.add(model);
    scene.add(new AmbientLight("#ffffff", 1.9));

    const floor = new Mesh(
      new PlaneGeometry(7, 2.1),
      new MeshBasicMaterial({
        color: "#D6A23A",
        opacity: 0.08,
        transparent: true,
      }),
    );
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -2.7;
    scene.add(floor);

    let frame = 0;
    let animationId = 0;
    const render = () => {
      frame += 0.01;
      model.rotation.y += 0.0025;
      model.position.y = Math.sin(frame) * 0.04;
      controls.update();
      renderer.render(scene, camera);
      animationId = window.requestAnimationFrame(render);
    };

    render();

    const resizeObserver = new ResizeObserver(() => {
      camera.aspect = container.clientWidth / container.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(container.clientWidth, container.clientHeight);
    });
    resizeObserver.observe(container);

    return () => {
      window.cancelAnimationFrame(animationId);
      resizeObserver.disconnect();
      controls.dispose();
      disposeObject(model);
      floor.geometry.dispose();
      if (Array.isArray(floor.material)) {
        floor.material.forEach(disposeMaterial);
      } else {
        disposeMaterial(floor.material);
      }
      renderer.dispose();
      container.removeChild(renderer.domElement);
    };
  }, [device]);

  return (
    <div className="relative h-full min-h-[500px] overflow-hidden rounded-card border border-hairline bg-[#090A0D]">
      <div ref={containerRef} className="h-full w-full" />
      <div className="absolute left-6 top-6 flex h-10 items-center gap-3 rounded-pill border border-hairline bg-elevated/90 px-4 text-sm font-semibold text-white">
        <span className="h-2 w-2 rounded-full bg-gold shadow-[0_0_20px_rgba(214,162,58,0.9)]" />
        Drag to orbit
      </div>
      <div className="absolute bottom-6 right-6 rounded-card border border-hairline bg-elevated/90 p-5">
        <div className="text-xs font-semibold uppercase tracking-[0.08em] text-muted">
          Model source
        </div>
        <div className="mt-3 text-2xl">Parametric GLB foundation</div>
        <p className="mt-3 max-w-[260px] text-sm leading-6 text-muted">
          Shape selects from connector, NFC, Nano, 5Ci, and Bio metadata until
          final first-party assets ship.
        </p>
      </div>
    </div>
  );
}
