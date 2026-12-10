export const profiles = [
  {
    id: 'competitive', name: 'Competitive', subtitle: 'High-refresh ranked play', focus: 'Fast frames',
    description: 'For ranked sessions, a cache-rich processor and a balanced graphics card put frame consistency first.',
    cpu: 'Ryzen 7 7800X3D', gpu: 'GeForce RTX 4070 Super', ram: '32 GB DDR5', storage: '1 TB NVMe', cooling: 'Dual-tower air cooler',
    details: ['The RTX 4070 Super pairs with the Ryzen X3D processor for high-refresh 1440p play.', 'A dual-tower air cooler moves heat toward the rear exhaust.', 'Front intake fans supply the GPU and CPU cooler. Warm air exits at the rear.']
  },
  {
    id: 'cinematic', name: 'Cinematic', subtitle: 'Detail-rich single player', focus: 'Visual fidelity',
    description: 'For richly lit worlds, the larger graphics card puts more memory and rendering headroom behind each scene.',
    cpu: 'Ryzen 7 7800X3D', gpu: 'GeForce RTX 4080 Super', ram: '32 GB DDR5', storage: '2 TB NVMe', cooling: '360 mm liquid cooler',
    details: ['The RTX 4080 Super brings 16 GB of graphics memory to demanding textures and lighting.', 'A roof-mounted radiator carries processor heat out of the chassis.', 'Front fans draw cool air past the graphics card. The roof radiator and rear fan exhaust it.']
  },
  {
    id: 'stream', name: 'Play + Stream', subtitle: 'Gaming and broadcasting', focus: 'Live production',
    description: 'For a game, stream, and overlays running together, extra memory and hardware encoding keep the workload balanced.',
    cpu: 'Ryzen 9 7900', gpu: 'GeForce RTX 4070 Ti Super', ram: '64 GB DDR5', storage: '2 TB NVMe', cooling: '240 mm liquid cooler',
    details: ['The RTX 4070 Ti Super has a dedicated encoder for capturing your broadcast.', 'A 240 mm liquid cooler handles sustained CPU work during longer streams.', 'Front intake feeds the card while the upper radiator and rear fan carry heat out.']
  }
] as const

export type PresetId = typeof profiles[number]['id']
export type Profile = typeof profiles[number]
export const isPreset = (id: unknown): id is PresetId => profiles.some(p => p.id === id)
export const profileById = (id: PresetId) => profiles.find(p => p.id === id)!
export const topics = ['Graphics', 'Cooling', 'Airflow'] as const
