import {ROAD_LINE_HEIGHT, ROAD_LINE_GAP} from '../constants';
import {GameEngineUpdateEventOptionType} from 'react-native-game-engine';

const REPEAT = ROAD_LINE_HEIGHT + ROAD_LINE_GAP;

const BackgroundSystem = (
  entities: any,
  _args: GameEngineUpdateEventOptionType,
) => {
  const bg = entities.background;
  const gs = entities.gameState;

  bg.speed = gs.currentSpeed;
  bg.scrollOffset += bg.speed;

  if (bg.scrollOffset >= REPEAT) {
    bg.scrollOffset -= REPEAT;
  }

  return entities;
};

export default BackgroundSystem;
