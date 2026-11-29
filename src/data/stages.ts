// The five buyer stages guides are grouped by (checklist 05). The order is the real sequence.

export const stages = [
  { id: 'need', name: 'Do I need tires?', summary: 'Tread depth, age and damage.' },
  { id: 'pick', name: 'Pick the right tire', summary: 'Size, type, load and speed.' },
  { id: 'buy', name: 'Buy and install', summary: 'Online prices, shipping and installers.' },
  { id: 'upsells', name: 'Avoid upsells', summary: "What's worth paying for at the counter." },
  { id: 'last', name: 'Make them last', summary: 'Pressure, rotation and alignment.' },
] as const;

export type StageId = (typeof stages)[number]['id'];
export const stageIds = stages.map((s) => s.id) as [StageId, ...StageId[]];

export function stageName(id: StageId): string {
  return stages.find((s) => s.id === id)?.name ?? id;
}
