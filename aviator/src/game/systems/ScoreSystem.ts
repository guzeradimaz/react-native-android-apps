import {GameEngineUpdateEventOptionType} from 'react-native-game-engine';

const DISTANCE_SCORE_INTERVAL = 10; // every 10 frames = 1 distance point

const ScoreSystem = (
  entities: any,
  {dispatch}: GameEngineUpdateEventOptionType,
) => {
  const gs = entities.gameState;

  // Distance-based scoring
  if (gs.frameCount % DISTANCE_SCORE_INTERVAL === 0) {
    dispatch({type: 'score', value: 1});
  }

  return entities;
};

export default ScoreSystem;
