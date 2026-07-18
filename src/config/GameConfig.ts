/**
 * Единая точка правды по балансу игры.
 * Идея: гейм-дизайнер должен иметь возможность подкрутить цифры,
 * не трогая логику. В реальном проекте это выгружается в JSON
 * и читается редактором ресурсов — здесь для простоты статический объект.
 */
export let GameConfig: any = null;

export async function loadGameConfig() {
  const response = await fetch('./config/GameConfig.json');
  if (!response.ok) {
    throw new Error('Failed to load GameConfig.json');
  }
  GameConfig = await response.json();
}

