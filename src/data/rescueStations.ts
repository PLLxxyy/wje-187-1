export interface RescueStation {
  id: string;
  name: string;
  altitude: number;
  position: [number, number];
  status: 'active' | 'standby' | 'maintenance';
  statusText: string;
  equipment: string[];
  staff: number;
}

export const rescueStations: RescueStation[] = [
  {
    id: 'rescue-1',
    name: '金顶救援站',
    altitude: 3200,
    position: [6, -10],
    status: 'active',
    statusText: '执勤中',
    equipment: ['急救箱', '氧气瓶', '担架', '通讯设备', '除颤仪'],
    staff: 4,
  },
  {
    id: 'rescue-2',
    name: '云杉坪救援站',
    altitude: 2600,
    position: [-6, -5],
    status: 'active',
    statusText: '执勤中',
    equipment: ['急救箱', '担架', '通讯设备', '保暖装备'],
    staff: 3,
  },
  {
    id: 'rescue-3',
    name: '雪松谷救援站',
    altitude: 2200,
    position: [10, -2],
    status: 'standby',
    statusText: '待命',
    equipment: ['急救箱', '担架', '通讯设备', '滑雪装备'],
    staff: 2,
  },
  {
    id: 'rescue-4',
    name: '山底急救中心',
    altitude: 1800,
    position: [5, 8],
    status: 'active',
    statusText: '执勤中',
    equipment: ['急救箱', '氧气瓶', '担架', '通讯设备', '除颤仪', '救护车'],
    staff: 6,
  },
  {
    id: 'rescue-5',
    name: '黑钻峰救援站',
    altitude: 3400,
    position: [-4, -14],
    status: 'maintenance',
    statusText: '设备维护',
    equipment: ['急救箱', '氧气瓶', '担架', '通讯设备'],
    staff: 1,
  },
];
