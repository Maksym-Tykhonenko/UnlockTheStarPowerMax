import UniqStarCases from './UnlockTheStarCasesPower';
import UniqStarSettings from './UnlockTheStarSettingsPower';
import UnlockTheStarHomePower from './UnlockTheStarHomePower';
import {
  View as UniqStarBox,
  Image as UniqStarImg,
  Pressable as UniqStarPress,
  Dimensions as UniqStarDimsApi,
} from 'react-native';
import React, { useState as useUniqStarState } from 'react';
import UniqStarTasks from './UnlockTheStarTasksPower';

type UniqStarScreens =
  | 'Unlock The Star HomeNav Power'
  | 'Unlock The Star Tasks Power'
  | 'Unlock The Star Cases Power'
  | 'Unlock The Star Settings Power';

const UnlockTheStarPowerNavPage: React.FC = () => {
  const [uniqStarDims, setUniqStarDims] = useUniqStarState(UniqStarDimsApi.get('window'));
  const [uniqStarActiveScreen, setUniqStarActiveScreen] = useUniqStarState<UniqStarScreens>(
    'Unlock The Star HomeNav Power'
  );

  const renderUniqStarScreens = () => {
    switch (uniqStarActiveScreen) {
      case 'Unlock The Star HomeNav Power':
        return (
          <UnlockTheStarHomePower
            activeScreen={uniqStarActiveScreen}
            setActiveScreen={setUniqStarActiveScreen}
          />
        );
      case 'Unlock The Star Tasks Power':
        return <UniqStarTasks />;
      case 'Unlock The Star Cases Power':
        return <UniqStarCases />;
      case 'Unlock The Star Settings Power':
        return <UniqStarSettings />;
      default:
        return null;
    }
  };

  const uniqStarBottomBarIcons = [
    {
      key: 'Unlock The Star HomeNav Power',
      gold: require('../UnlockTheStarPowerAssets/UnlockTheStarPowerImages/unlockGoldButtons/unlockHome.png'),
      white: require('../UnlockTheStarPowerAssets/UnlockTheStarPowerImages/unlockWhiteButtons/unlockHome.png'),
    },
    {
      key: 'Unlock The Star Tasks Power',
      gold: require('../UnlockTheStarPowerAssets/UnlockTheStarPowerImages/unlockGoldButtons/unlockTasks.png'),
      white: require('../UnlockTheStarPowerAssets/UnlockTheStarPowerImages/unlockWhiteButtons/unlockTasks.png'),
    },
    {
      key: 'Unlock The Star Cases Power',
      gold: require('../UnlockTheStarPowerAssets/UnlockTheStarPowerImages/unlockGoldButtons/unlockCases.png'),
      white: require('../UnlockTheStarPowerAssets/UnlockTheStarPowerImages/unlockWhiteButtons/unlockCases.png'),
    },
    {
      key: 'Unlock The Star Settings Power',
      gold: require('../UnlockTheStarPowerAssets/UnlockTheStarPowerImages/unlockGoldButtons/unlockSettings.png'),
      white: require('../UnlockTheStarPowerAssets/UnlockTheStarPowerImages/unlockWhiteButtons/unlockSettings.png'),
    },
  ];

  return (
    <UniqStarBox
      style={{
        flex: 1,
        width: uniqStarDims.width,
        height: uniqStarDims.height,
        alignSelf: 'center',
      }}
    >
      <UniqStarImg
        source={require('../UnlockTheStarPowerAssets/UnlockTheStarPowerImages/starBackGround.png')}
        resizeMode="cover"
        style={{
          position: 'absolute',
          width: uniqStarDims.width,
          height: uniqStarDims.height,
        }}
      />

      {renderUniqStarScreens()}

      {/* Bottom Bar */}
      <UniqStarBox
        style={{
          borderRadius: uniqStarDims.width * 0.07,
          flexDirection: 'row',
          borderWidth: 2,
          elevation: 6,
          backgroundColor: 'rgba(0,0,0,0.97)',
          width: uniqStarDims.width * 0.82,
          zIndex: 100,
          borderColor: '#FFD700',
          height: uniqStarDims.height * 0.09,
          bottom: uniqStarDims.height * 0.04,
          alignItems: 'center',
          alignSelf: 'center',
          shadowColor: '#FFD700',
          justifyContent: 'space-around',
          shadowOpacity: 0.3,
          position: 'absolute',
          shadowRadius: 10,
        }}
      >
        {uniqStarBottomBarIcons.map((item) => (
          <UniqStarPress
            key={item.key}
            onPress={() => setUniqStarActiveScreen(item.key as UniqStarScreens)}
            style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}
          >
            <UniqStarImg

              source={uniqStarActiveScreen === item.key ? item.gold : item.white}

              style={{
                height: uniqStarDims.width * 0.11,
                resizeMode: 'contain',
                width: uniqStarDims.width * 0.11,
              }}
              
            />
          </UniqStarPress>
        ))}
      </UniqStarBox>
    </UniqStarBox>
  );
};

export default UnlockTheStarPowerNavPage;
