import AsyncStorage from '@react-native-async-storage/async-storage';
import {
    Animated as UnlockStarPowerAnim,
    Image as UnlockStarPowerImg,
    View as UnlockStarPowerBox,
    Dimensions as UnlockStarPowerDims,
    ImageBackground as UnlockStarPowerBg,
} from 'react-native';
const ONBOARD_KEY_UNLOCK = 'unlockStarPower_onboard';
import React, {
    useLayoutEffect as useUnlockStarPowerLayEff,
    useRef as useUnlockStarPowerRef,
} from 'react';
import { useNavigation as useUnlockStarPowerNav } from '@react-navigation/native';

const UnlockTheStarPowerLoading: React.FC = () => {
    const navigation = useUnlockStarPowerNav();
    const unlockMetricsStar = UnlockStarPowerDims.get('window');

    const animScale = useUnlockStarPowerRef(new UnlockStarPowerAnim.Value(0.3)).current;

    useUnlockStarPowerLayEff(() => {
        let shouldShowOnboarding = false;
        let shouldShowReg = false;

        const bootstrap = async () => {
            try {
                const [onboardFlag, storedUser] = await Promise.all([
                    AsyncStorage.getItem(ONBOARD_KEY_UNLOCK),
                    AsyncStorage.getItem('starPowerUser'),
                ]);

                if (!onboardFlag && !storedUser) {
                    shouldShowOnboarding = true;
                    await AsyncStorage.setItem(ONBOARD_KEY_UNLOCK, 'true');
                } else if (onboardFlag && !storedUser) {
                    shouldShowReg = true;
                }
            } catch (err) {
                if (__DEV__) console.warn('UnlockTheStarPowerLoading init error:', err);
            }

            //setTimeout(() => {
            //    navigation.replace(
            //        shouldShowOnboarding
            //            ? 'UnlockTheStarPowerOnboarding'
            //            : shouldShowReg
            //                ? 'UnlockTheStarPowerRegSign'
            //                : 'UnlockTheStarPowerNavPage'
            //    );
            //}, 750);
        };

        bootstrap();
    }, [navigation, animScale]);

    return (
        <UnlockStarPowerBox
            style={{
                flex: 1,
                justifyContent: 'center',
                alignItems: 'center',
            }}
        >
            <UnlockStarPowerBg
                source={require('../UnlockTheStarPowerAssets/UnlockTheStarPowerImages/unlockLoaderImage.png')}
                style={{
                    zIndex: -1,
                    width: unlockMetricsStar.width,
                    alignSelf: 'center',
                    height: unlockMetricsStar.height,
                    position: 'absolute',
                }}
                resizeMode="cover"
            />
            <UnlockStarPowerImg
                source={require('../UnlockTheStarPowerAssets/UnlockTheStarPowerImages/unlockStarAnimation.gif')}
                style={{
                    bottom: unlockMetricsStar.height * 0.045,
                    height: unlockMetricsStar.width * 0.52,
                    width: unlockMetricsStar.width * 0.52,
                    position: 'absolute',
                }}
                resizeMode="contain"
            />
        </UnlockStarPowerBox>
    );
};

export default UnlockTheStarPowerLoading;
