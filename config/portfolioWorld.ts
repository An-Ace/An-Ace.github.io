export interface WorldSceneMeta {
  id: string
  number: string
  label: string
  skyStage: 0 | 1 | 2 | 3
}

export const WORLD_SCENES: WorldSceneMeta[] = [
  { id: 'scene-start', number: '01', label: 'Start', skyStage: 0 },
  { id: 'scene-about', number: '02', label: 'About', skyStage: 0 },
  { id: 'scene-expertise', number: '03', label: 'Expertise', skyStage: 1 },
  { id: 'scene-experience', number: '04', label: 'Experience', skyStage: 1 },
  { id: 'scene-projects', number: '05', label: 'Projects', skyStage: 2 },
  { id: 'scene-contacts', number: '06', label: 'Finish', skyStage: 3 }
]

export const WORLD_NAV_ITEMS = [
  { number: '01', label: 'Start', targetId: 'scene-start' },
  { number: '02', label: 'About', targetId: 'scene-about' },
  { number: '03', label: 'Expertise', targetId: 'scene-expertise' },
  { number: '04', label: 'Projects', targetId: 'scene-projects' },
  { number: '05', label: 'Contacts', targetId: 'scene-contacts' }
]
