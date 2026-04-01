import React from 'react';
import {View, StyleSheet} from 'react-native';

interface BonusProps {
  position: {x: number; y: number};
  size: number;
  variant: 'coin' | 'star';
  collected: boolean;
}

const Bonus: React.FC<BonusProps> = ({position, size, variant, collected}) => {
  if (collected) return null;

  return (
    <View
      style={[
        styles.container,
        {
          left: position.x - size / 2,
          top: position.y - size / 2,
          width: size,
          height: size,
        },
      ]}>
      {variant === 'coin' ? (
        <View style={{width: size, height: size, alignItems: 'center', justifyContent: 'center'}}>
          {/* Outer glow */}
          <View style={{
            position: 'absolute',
            width: size + 8,
            height: size + 8,
            borderRadius: (size + 8) / 2,
            backgroundColor: 'rgba(251,191,36,0.2)',
          }} />
          {/* Coin body */}
          <View style={{
            width: size,
            height: size,
            borderRadius: size / 2,
            backgroundColor: '#FBBF24',
            shadowColor: '#F59E0B',
            shadowOffset: {width: 0, height: 0},
            shadowOpacity: 0.5,
            shadowRadius: 4,
            elevation: 3,
            alignItems: 'center',
            justifyContent: 'center',
          }}>
            {/* Inner ring */}
            <View style={{
              width: size * 0.65,
              height: size * 0.65,
              borderRadius: size * 0.325,
              backgroundColor: '#F59E0B',
            }}>
              {/* Dollar symbol line */}
              <View style={{
                position: 'absolute',
                top: size * 0.15,
                left: size * 0.28,
                width: 2,
                height: size * 0.35,
                backgroundColor: '#FBBF24',
                borderRadius: 1,
              }} />
            </View>
          </View>
        </View>
      ) : (
        <View style={{width: size, height: size, alignItems: 'center', justifyContent: 'center'}}>
          {/* Star glow */}
          <View style={{
            position: 'absolute',
            width: size + 10,
            height: size + 10,
            borderRadius: (size + 10) / 2,
            backgroundColor: 'rgba(239,68,68,0.2)',
          }} />
          {/* Star body */}
          <View style={{
            width: size * 0.8,
            height: size * 0.8,
            backgroundColor: '#EF4444',
            borderRadius: 4,
            transform: [{rotate: '45deg'}],
            shadowColor: '#EF4444',
            shadowOffset: {width: 0, height: 0},
            shadowOpacity: 0.5,
            shadowRadius: 6,
            elevation: 4,
          }} />
          {/* Cross overlay */}
          <View style={{
            position: 'absolute',
            width: size * 0.8,
            height: size * 0.8,
            backgroundColor: '#F87171',
            borderRadius: 4,
            shadowColor: '#EF4444',
            shadowOffset: {width: 0, height: 0},
            shadowOpacity: 0.3,
            shadowRadius: 3,
            elevation: 3,
          }} />
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
  },
});

export default React.memo(Bonus);
