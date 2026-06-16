import { useMemo } from 'react';
import { rescueStations } from '../data/rescueStations';

function noise2D(x: number, y: number): number {
  const n = Math.sin(x * 12.9898 + y * 78.233) * 43758.5453;
  return n - Math.floor(n);
}

function smoothNoise(x: number, y: number): number {
  const ix = Math.floor(x);
  const iy = Math.floor(y);
  const fx = x - ix;
  const fy = y - iy;
  const sx = fx * fx * (3 - 2 * fx);
  const sy = fy * fy * (3 - 2 * fy);
  const n00 = noise2D(ix, iy);
  const n10 = noise2D(ix + 1, iy);
  const n01 = noise2D(ix, iy + 1);
  const n11 = noise2D(ix + 1, iy + 1);
  return (n00 * (1 - sx) + n10 * sx) * (1 - sy) + (n01 * (1 - sx) + n11 * sx) * sy;
}

function mountainHeight(x: number, z: number): number {
  const dist = Math.sqrt(x * x + z * z);
  const peakHeight = 20 * Math.exp(-dist * dist / 180);
  const ridgeHeight = 8 * Math.exp(-(x * x) / 50) * Math.exp(-((z + 5) * (z + 5)) / 200);
  const noiseVal = (smoothNoise(x * 0.08, z * 0.08) * 0.6 + smoothNoise(x * 0.16, z * 0.16) * 0.3) * 5;
  const edgeFalloff = Math.max(0, 1 - dist / 30);
  return peakHeight + ridgeHeight + noiseVal + edgeFalloff * 2;
}

interface StationStyle {
  baseColor: string;
  roofColor: string;
  crossColor: string;
  accentColor: string;
}

function getStationColors(status: string): StationStyle {
  switch (status) {
    case 'active':
      return {
        baseColor: '#ffffff',
        roofColor: '#e74c3c',
        crossColor: '#e74c3c',
        accentColor: '#c0392b',
      };
    case 'standby':
      return {
        baseColor: '#f0f0f0',
        roofColor: '#f39c12',
        crossColor: '#f39c12',
        accentColor: '#d68910',
      };
    case 'maintenance':
      return {
        baseColor: '#bdc3c7',
        roofColor: '#7f8c8d',
        crossColor: '#95a5a6',
        accentColor: '#6c7a7d',
      };
    default:
      return {
        baseColor: '#ffffff',
        roofColor: '#e74c3c',
        crossColor: '#e74c3c',
        accentColor: '#c0392b',
      };
  }
}

export function RescueStations() {
  const stations = useMemo(() => {
    return rescueStations.map((station) => {
      const x = station.position[0];
      const z = station.position[1];
      const y = mountainHeight(x, z);
      const colors = getStationColors(station.status);

      return {
        ...station,
        worldPosition: [x, y, z] as [number, number, number],
        colors,
      };
    });
  }, []);

  return (
    <group>
      {stations.map((station) => {
        const { worldPosition, colors } = station;

        return (
          <group key={station.id} position={[worldPosition[0], worldPosition[1], worldPosition[2]]}>
            {/* 基座平台 */}
            <mesh position={[0, 0.1, 0]} receiveShadow castShadow>
              <boxGeometry args={[1.6, 0.2, 1.6]} />
              <meshStandardMaterial color="#2c3e50" roughness={0.9} />
            </mesh>

            {/* 主体建筑 */}
            <mesh position={[0, 0.8, 0]} castShadow receiveShadow>
              <boxGeometry args={[1.2, 1.2, 1]} />
              <meshStandardMaterial color={colors.baseColor} roughness={0.6} />
            </mesh>

            {/* 屋顶 - 用多个盒体拼接成人字形 */}
            <mesh position={[-0.3, 1.65, 0]} rotation={[0, 0, Math.PI / 4]} castShadow>
              <boxGeometry args={[0.9, 0.12, 1.05]} />
              <meshStandardMaterial color={colors.roofColor} roughness={0.7} />
            </mesh>
            <mesh position={[0.3, 1.65, 0]} rotation={[0, 0, -Math.PI / 4]} castShadow>
              <boxGeometry args={[0.9, 0.12, 1.05]} />
              <meshStandardMaterial color={colors.roofColor} roughness={0.7} />
            </mesh>
            {/* 屋顶顶部横梁 */}
            <mesh position={[0, 1.78, 0]} castShadow>
              <boxGeometry args={[0.15, 0.1, 1.05]} />
              <meshStandardMaterial color={colors.accentColor} roughness={0.7} />
            </mesh>

            {/* 红十字 - 竖条 */}
            <mesh position={[0, 0.85, 0.51]}>
              <boxGeometry args={[0.22, 0.55, 0.04]} />
              <meshStandardMaterial color={colors.crossColor} roughness={0.5} />
            </mesh>

            {/* 红十字 - 横条 */}
            <mesh position={[0, 0.85, 0.51]}>
              <boxGeometry args={[0.55, 0.22, 0.04]} />
              <meshStandardMaterial color={colors.crossColor} roughness={0.5} />
            </mesh>

            {/* 红十字边框效果（稍大的深色盒体在后面） */}
            <mesh position={[0, 0.85, 0.505]}>
              <boxGeometry args={[0.26, 0.59, 0.02]} />
              <meshStandardMaterial color="#8b0000" roughness={0.6} />
            </mesh>
            <mesh position={[0, 0.85, 0.505]}>
              <boxGeometry args={[0.59, 0.26, 0.02]} />
              <meshStandardMaterial color="#8b0000" roughness={0.6} />
            </mesh>

            {/* 门 */}
            <mesh position={[0.4, 0.45, 0.51]}>
              <boxGeometry args={[0.28, 0.5, 0.03]} />
              <meshStandardMaterial color={colors.accentColor} roughness={0.8} />
            </mesh>
            {/* 门把手 */}
            <mesh position={[0.28, 0.45, 0.53]}>
              <boxGeometry args={[0.04, 0.04, 0.02]} />
              <meshStandardMaterial color="#f1c40f" metalness={0.5} roughness={0.3} />
            </mesh>

            {/* 天线 - 用细盒体 */}
            <mesh position={[0.45, 2.05, 0]} castShadow>
              <boxGeometry args={[0.04, 0.5, 0.04]} />
              <meshStandardMaterial color="#34495e" metalness={0.5} roughness={0.4} />
            </mesh>
            {/* 天线底座 */}
            <mesh position={[0.45, 1.8, 0]} castShadow>
              <boxGeometry args={[0.1, 0.06, 0.1]} />
              <meshStandardMaterial color="#2c3e50" metalness={0.4} roughness={0.5} />
            </mesh>

            {/* 天线顶部信号灯 - 用盒体代替球体 */}
            {station.status === 'active' && (
              <group position={[0.45, 2.32, 0]}>
                <mesh>
                  <boxGeometry args={[0.08, 0.08, 0.08]} />
                  <meshStandardMaterial
                    color="#e74c3c"
                    emissive="#e74c3c"
                    emissiveIntensity={0.9}
                  />
                </mesh>
                {/* 信号灯光晕效果 */}
                <mesh position={[0, 0, 0]}>
                  <boxGeometry args={[0.12, 0.04, 0.12]} />
                  <meshStandardMaterial
                    color="#ff6b6b"
                    emissive="#ff6b6b"
                    emissiveIntensity={0.4}
                    transparent
                    opacity={0.6}
                  />
                </mesh>
              </group>
            )}

            {/* 侧面窗户 - 左侧 */}
            <mesh position={[-0.61, 1.0, 0]}>
              <boxGeometry args={[0.02, 0.28, 0.3]} />
              <meshStandardMaterial
                color="#87ceeb"
                emissive="#87ceeb"
                emissiveIntensity={0.15}
                transparent
                opacity={0.8}
              />
            </mesh>
            {/* 左侧窗户窗框 */}
            <mesh position={[-0.60, 1.0, 0]}>
              <boxGeometry args={[0.01, 0.32, 0.02]} />
              <meshStandardMaterial color="#2c3e50" />
            </mesh>
            <mesh position={[-0.60, 1.0, 0]}>
              <boxGeometry args={[0.01, 0.02, 0.34]} />
              <meshStandardMaterial color="#2c3e50" />
            </mesh>

            {/* 侧面窗户 - 右侧 */}
            <mesh position={[0.61, 1.0, 0]}>
              <boxGeometry args={[0.02, 0.28, 0.3]} />
              <meshStandardMaterial
                color="#87ceeb"
                emissive="#87ceeb"
                emissiveIntensity={0.15}
                transparent
                opacity={0.8}
              />
            </mesh>
            {/* 右侧窗户窗框 */}
            <mesh position={[0.60, 1.0, 0]}>
              <boxGeometry args={[0.01, 0.32, 0.02]} />
              <meshStandardMaterial color="#2c3e50" />
            </mesh>
            <mesh position={[0.60, 1.0, 0]}>
              <boxGeometry args={[0.01, 0.02, 0.34]} />
              <meshStandardMaterial color="#2c3e50" />
            </mesh>

            {/* 急救箱（建筑旁边） */}
            <mesh position={[-0.85, 0.28, 0.2]} castShadow>
              <boxGeometry args={[0.3, 0.22, 0.18]} />
              <meshStandardMaterial color={colors.baseColor} roughness={0.7} />
            </mesh>
            {/* 急救箱红十字 - 竖条 */}
            <mesh position={[-0.85, 0.28, 0.3]}>
              <boxGeometry args={[0.06, 0.14, 0.02]} />
              <meshStandardMaterial color={colors.crossColor} />
            </mesh>
            {/* 急救箱红十字 - 横条 */}
            <mesh position={[-0.85, 0.28, 0.3]}>
              <boxGeometry args={[0.14, 0.06, 0.02]} />
              <meshStandardMaterial color={colors.crossColor} />
            </mesh>

            {/* 建筑正面上方小标识牌 */}
            <mesh position={[0, 1.35, 0.51]}>
              <boxGeometry args={[0.4, 0.12, 0.02]} />
              <meshStandardMaterial color={colors.accentColor} roughness={0.6} />
            </mesh>
          </group>
        );
      })}
    </group>
  );
}
