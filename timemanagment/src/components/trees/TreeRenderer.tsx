import React from 'react';
import { View } from 'react-native';
import { TreeType, TreeGrowthStage } from '../../stores/types';
import OakTree from './OakTree';
import PineTree from './PineTree';
import CherryBlossomTree from './CherryBlossomTree';
import MapleTree from './MapleTree';
import WillowTree from './WillowTree';
import BambooTree from './BambooTree';
import CactusTree from './CactusTree';
import BonsaiTree from './BonsaiTree';
import PalmTree from './PalmTree';
import RedwoodTree from './RedwoodTree';
import DeadTree from './DeadTree';

interface TreeRendererProps {
  type: TreeType;
  progress: number;
  size?: number;
  growthStage?: TreeGrowthStage;
}

export default function TreeRenderer({ type, progress, size = 200, growthStage }: TreeRendererProps) {
  if (growthStage === 'dead') {
    return <DeadTree size={size} />;
  }

  const isWithered = growthStage === 'withered';
  const opacity = isWithered ? 0.5 : 1;

  const TreeComponent = {
    oak: OakTree,
    pine: PineTree,
    cherry_blossom: CherryBlossomTree,
    maple: MapleTree,
    willow: WillowTree,
    bamboo: BambooTree,
    cactus: CactusTree,
    bonsai: BonsaiTree,
    palm: PalmTree,
    redwood: RedwoodTree,
  }[type] || OakTree;

  return (
    <View style={{ opacity }}>
      <TreeComponent progress={progress} size={size} />
    </View>
  );
}
