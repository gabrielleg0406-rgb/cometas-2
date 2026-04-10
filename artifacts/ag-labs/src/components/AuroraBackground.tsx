import { useEffect, useRef, useState } from 'react';

const AuroraBackground = () => {
  const mountRef = useRef<HTMLDivElement>(null);
  const [webglFailed, setWebglFailed] = useState(false);

  useEffect(() => {
    // Test WebGL support first
    try {
      const testCanvas = document.createElement('canvas');
      const testCtx = testCanvas.getContext('webgl') || testCanvas.getContext('experimental-webgl');
      if (!testCtx) {
        setWebglFailed(true);
        return;
      }
    } catch {
      setWebglFailed(true);
      return;
    }

    let THREE: typeof import('three') | null = null;
    let animationFrameId: number;
    let currentMount: HTMLDivElement | null = null;
    let renderer: import('three').WebGLRenderer | null = null;
    let material: import('three').ShaderMaterial | null = null;
    let geometry: import('three').PlaneGeometry | null = null;

    const init = async () => {
      if (!mountRef.current) return;
      currentMount = mountRef.current;

      try {
        THREE = await import('three');

        const scene = new THREE.Scene();
        const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
        renderer = new THREE.WebGLRenderer({ antialias: false, powerPreference: 'low-power' });
        renderer.setSize(window.innerWidth, window.innerHeight);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
        renderer.domElement.style.position = 'fixed';
        renderer.domElement.style.top = '0';
        renderer.domElement.style.left = '0';
        renderer.domElement.style.zIndex = '0';
        renderer.domElement.style.display = 'block';
        renderer.domElement.style.pointerEvents = 'none';
        currentMount.appendChild(renderer.domElement);

        material = new THREE.ShaderMaterial({
          uniforms: {
            iTime: { value: 0 },
            iResolution: { value: new THREE.Vector2(window.innerWidth, window.innerHeight) }
          },
          vertexShader: `void main() { gl_Position = vec4(position, 1.0); }`,
          fragmentShader: `
            uniform float iTime;
            uniform vec2 iResolution;
            #define NUM_OCTAVES 3
            float rand(vec2 n) { return fract(sin(dot(n, vec2(12.9898, 4.1414))) * 43758.5453); }
            float noise(vec2 p) {
              vec2 ip = floor(p);
              vec2 u = fract(p);
              u = u*u*(3.0-2.0*u);
              float res = mix(
                mix(rand(ip), rand(ip+vec2(1.0,0.0)), u.x),
                mix(rand(ip+vec2(0.0,1.0)), rand(ip+vec2(1.0,1.0)), u.x),
                u.y
              );
              return res*res;
            }
            float fbm(vec2 x) {
              float v = 0.0;
              float a = 0.3;
              vec2 shift = vec2(100);
              mat2 rot = mat2(cos(0.5), sin(0.5), -sin(0.5), cos(0.50));
              for(int i=0; i<NUM_OCTAVES; ++i) {
                v += a*noise(x);
                x = rot*x*2.0+shift;
                a *= 0.4;
              }
              return v;
            }
            void main() {
              vec2 p = ((gl_FragCoord.xy) - iResolution.xy*0.5) / iResolution.y * mat2(6.,-4.,4.,6.);
              vec4 o = vec4(0.);
              float f = 2.0 + fbm(p + vec2(iTime*5.0, 0.0)) * 0.5;
              for(float i=0.; i++<35.;) {
                vec2 v = p + cos(i*i+(iTime+p.x*0.08)*0.025+i*vec2(13.,11.))*3.5;
                float tailNoise = fbm(v + vec2(iTime*0.5, i)) * 0.3 * (1.0-(i/35.0));
                vec4 auroraColors = vec4(
                  0.05 + 0.15*sin(i*0.2+iTime*0.4),
                  0.15 + 0.3*cos(i*0.3+iTime*0.5),
                  0.5 + 0.3*sin(i*0.4+iTime*0.3),
                  1.0
                );
                vec4 currentContribution = auroraColors * exp(sin(i*i+iTime*0.8)) / length(max(v, vec2(v.x*f*0.015, v.y*1.5)));
                float thinnessFactor = smoothstep(0.0, 1.0, i/35.0) * 0.6;
                o += currentContribution * (1.0 + tailNoise*0.8) * thinnessFactor;
              }
              o = tanh(pow(o/100.0, vec4(1.6)));
              gl_FragColor = o * 1.2;
            }
          `
        });

        geometry = new THREE.PlaneGeometry(2, 2);
        const mesh = new THREE.Mesh(geometry, material);
        scene.add(mesh);

        let lastTime = 0;

        const animate = (time: number) => {
          animationFrameId = requestAnimationFrame(animate);
          const delta = (time - lastTime) / 1000;
          lastTime = time;
          if (material) material.uniforms.iTime.value += delta * 0.8;
          if (renderer) renderer.render(scene, camera);
        };

        const handleResize = () => {
          if (!renderer || !material) return;
          renderer.setSize(window.innerWidth, window.innerHeight);
          material.uniforms.iResolution.value.set(window.innerWidth, window.innerHeight);
        };

        window.addEventListener('resize', handleResize);
        animationFrameId = requestAnimationFrame(animate);

        return () => {
          window.removeEventListener('resize', handleResize);
        };
      } catch {
        setWebglFailed(true);
      }
    };

    let cleanup: (() => void) | undefined;
    init().then((cleanupFn) => { cleanup = cleanupFn; });

    return () => {
      if (cleanup) cleanup();
      cancelAnimationFrame(animationFrameId);
      if (currentMount && renderer && currentMount.contains(renderer.domElement)) {
        currentMount.removeChild(renderer.domElement);
      }
      if (renderer) renderer.dispose();
      if (material) material.dispose();
      if (geometry) geometry.dispose();
    };
  }, []);

  if (webglFailed) {
    return (
      <div
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          zIndex: 0,
          pointerEvents: 'none',
          background: 'radial-gradient(ellipse at 20% 50%, rgba(59,130,246,0.08) 0%, transparent 60%), radial-gradient(ellipse at 80% 20%, rgba(139,92,246,0.08) 0%, transparent 60%), radial-gradient(ellipse at 50% 80%, rgba(16,185,129,0.05) 0%, transparent 60%)',
        }}
      />
    );
  }

  return <div ref={mountRef} />;
};

export default AuroraBackground;
