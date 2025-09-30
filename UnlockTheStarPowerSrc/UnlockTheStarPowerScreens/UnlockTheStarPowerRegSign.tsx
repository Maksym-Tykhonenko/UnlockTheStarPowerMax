import { useNavigation as useUnlockStarPowerNav } from '@react-navigation/native';
import React, { useState as useUnlockStarPowerState } from 'react';
import {
  Dimensions,
  Keyboard,
  SafeAreaView as UnlockStarPowerSafe,
  Text as UnlockStarPowerTxt,
  TouchableOpacity as UnlockStarPowerPress,
  Image as UnlockStarPowerImg,
  TextInput,
  TouchableWithoutFeedback,
  View as UnlockStarPowerBox,
} from 'react-native';
import { launchImageLibrary } from 'react-native-image-picker';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { fonts as unlockFonts } from '../fonts';
import UnlockStarPowerGradientButton from '../UnlockTheStarPowerComponents/UnlockStarPowerGradientButton';

const UnlockTheStarPowerRegSign: React.FC = () => {
  const [avatar, setAvatar] = useUnlockStarPowerState<string | null>(null);
  const unlockStarDims = Dimensions.get('window');
  const [username, setUsername] = useUnlockStarPowerState('');
  const navigation = useUnlockStarPowerNav();

  const pickAvatar = async () => {
    const result = await launchImageLibrary({ mediaType: 'photo' });
    if (result.assets?.length) {
      setAvatar(result.assets[0].uri || null);
    }
  };

  const startJourney = async () => {
    if (!username.trim() || !avatar) return;
    const user = { name: username.trim(), photo: avatar };
    try {
      await AsyncStorage.setItem('starPowerUser', JSON.stringify(user));
      navigation.replace?.('UnlockTheStarPowerNavPage');
    } catch (err) {
      if (__DEV__) console.warn('Failed to save user:', err);
    }
  };

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
      <UnlockStarPowerSafe style={{ flex: 1 }}>
        {/* Background */}
        <UnlockStarPowerBox style={{ position: 'absolute', width: unlockStarDims.width, height: unlockStarDims.height }}>
          <UnlockStarPowerImg
            source={require('../UnlockTheStarPowerAssets/UnlockTheStarPowerImages/starBackGround.png')}
            resizeMode="cover"
            style={{ width: unlockStarDims.width, height: unlockStarDims.height }}
          />
        </UnlockStarPowerBox>

        {/* Form content */}
        <UnlockStarPowerBox style={{ alignItems: 'center', marginTop: unlockStarDims.height * 0.05 }}>
          {/* Logo */}
          <UnlockStarPowerBox
            style={{
              elevation: 8,
              marginBottom: unlockStarDims.height * 0.025,
              shadowColor: '#FFD700',
              shadowRadius: unlockStarDims.width * 0.08,
              shadowOpacity: 0.95,
              alignItems: 'center',
            }}
          >
            <UnlockStarPowerImg
              source={require('../UnlockTheStarPowerAssets/UnlockTheStarPowerImages/starLogo.png')}
              style={{
                height: unlockStarDims.width * 0.42,
                marginBottom: unlockStarDims.height * 0.015,
                width: unlockStarDims.width * 0.42,
              }}
              resizeMode="contain"
            />
          </UnlockStarPowerBox>

          {/* Card */}
          <UnlockStarPowerBox
            style={{
              elevation: 5,
              borderRadius: unlockStarDims.width * 0.075,
              width: unlockStarDims.width * 0.9,
              borderColor: '#FFD700',
              padding: unlockStarDims.width * 0.065,
              backgroundColor: 'rgba(0,0,0,0.92)',
              alignItems: 'center',
              shadowColor: '#FFD700',
              shadowRadius: unlockStarDims.width * 0.025,
              shadowOpacity: 0.35,
              borderWidth: 2,
            }}
          >
            <UnlockStarPowerTxt
              style={{
                marginBottom: unlockStarDims.height * 0.02,
                color: '#fff',
                fontFamily: unlockFonts.unlockTheStarPoweMontserBold,
                fontSize: unlockStarDims.width * 0.056,
              }}
            >
              Create your profile
            </UnlockStarPowerTxt>

            {/* Avatar picker */}
            <UnlockStarPowerPress
              onPress={pickAvatar}
              style={{
                marginBottom: unlockStarDims.height * 0.03,
                borderRadius: unlockStarDims.width * 0.06,
                alignItems: 'center',
                height: unlockStarDims.width * 0.36,
                width: unlockStarDims.width * 0.36,
                justifyContent: 'center',
                backgroundColor: '#333',
              }}
            >
              {avatar ? (
                <UnlockStarPowerImg
                  source={{ uri: avatar }}
                  style={{
                    borderRadius: unlockStarDims.width * 0.06,
                    height: unlockStarDims.width * 0.36,
                    width: unlockStarDims.width * 0.36,
                  }}
                />
              ) : (
                <>
                  <UnlockStarPowerImg
                    source={require('../UnlockTheStarPowerAssets/UnlockTheStarPowerImages/starCamera.png')}
                    style={{
                      marginBottom: unlockStarDims.height * 0.012,
                      height: unlockStarDims.width * 0.1,
                      width: unlockStarDims.width * 0.1,
                    }}
                    resizeMode="contain"
                  />
                  <UnlockStarPowerTxt
                    style={{
                      fontFamily: unlockFonts.unlockTheStarPoweMontserRegular,
                      fontSize: unlockStarDims.width * 0.04,
                      color: '#fff',
                    }}
                  >
                    Add photo
                  </UnlockStarPowerTxt>
                </>
              )}
            </UnlockStarPowerPress>

            {/* Input */}
            <TextInput
              value={username}
              onChangeText={setUsername}
              maxLength={20}
              placeholder="Enter your name"
              placeholderTextColor="#bbb"
              style={{
                fontFamily: unlockFonts.unlockTheStarPoweMontserRegular,
                color: '#fff',
                borderRadius: 22,
                marginBottom: 12,
                paddingHorizontal: 18,
                fontSize: 18,
                paddingVertical: 12,
                width: '88%',
                backgroundColor: '#333',
              }}
            />

            {/* Button */}
            <UnlockStarPowerGradientButton
              height={unlockStarDims.height * 0.07}
              onUnlockPressStar={startJourney}
              text="Start"
              width={unlockStarDims.width * 0.72}
              style={{
                opacity: username.trim() && avatar ? 1 : 0,
                marginTop: unlockStarDims.height * 0.02,
              }}
              textStyle={{ fontSize: unlockStarDims.width * 0.05 }}
            />
          </UnlockStarPowerBox>
        </UnlockStarPowerBox>
      </UnlockStarPowerSafe>
    </TouchableWithoutFeedback>
  );
};

export default UnlockTheStarPowerRegSign;
