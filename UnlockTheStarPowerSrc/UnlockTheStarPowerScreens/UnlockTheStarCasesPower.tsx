import AsyncStorage from '@react-native-async-storage/async-storage';
import { fonts } from '../fonts';
import UnlockStarPowerGradientButton from '../UnlockTheStarPowerComponents/UnlockStarPowerGradientButton';
import React, { useState as useUnlockStarState, useEffect as useUnlockStarEffect } from 'react';
import {
    TouchableWithoutFeedback as UnlockStarNoTouch,
    Share,
    TouchableOpacity as UnlockStarPress,
    Image as UnlockStarImg,
    View as UnlockStarBox,
    Text as UnlockStarTxt,
    SafeAreaView as UnlockStarSafe,
    Dimensions as UnlockStarDims,
    Animated,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { BlurView } from '@react-native-community/blur';
import { goldStarChest as goldPrizes, blueStarChest as bluePrizes, purpleStarChest as purplePrizes } from '../UnlockTheStarDataPower/unlockTheStarsPrises';

interface IUnlockStarProps {
    activeScreen: string;
    setActiveScreen: (screen: string) => void;
}

const caseTypes = [
    {
        key: 'gold',
        closedImg: require('../UnlockTheStarPowerAssets/UnlockTheStarPowerImages/unlockCases/caseGoldClosed.png'),
        openedImg: require('../UnlockTheStarPowerAssets/UnlockTheStarPowerImages/unlockCases/caseGoldOpened.png'),
        color: '#FFD700',
    },
    {
        key: 'blue',
        closedImg: require('../UnlockTheStarPowerAssets/UnlockTheStarPowerImages/unlockCases/caseBlueClosed.png'),
        openedImg: require('../UnlockTheStarPowerAssets/UnlockTheStarPowerImages/unlockCases/caseBlueOpened.png'),
        color: '#3A7BFF',
    },
    {
        key: 'purple',
        closedImg: require('../UnlockTheStarPowerAssets/UnlockTheStarPowerImages/unlockCases/casePurpleClosed.png'),
        openedImg: require('../UnlockTheStarPowerAssets/UnlockTheStarPowerImages/unlockCases/casePurpleOpened.png'),
        color: '#A259FF',
    },
];

const UnlockTheStarCasesPower: React.FC<IUnlockStarProps> = ({ setActiveScreen }) => {
    const [rewardText, setRewardText] = useUnlockStarState('');
    const [selectedCaseIdx, setSelectedCaseIdx] = useUnlockStarState(0);
    const [userUnlockTheStarsAmount, setUserUnlockTheStarsAmount] = useUnlockStarState(0);
    const [isCaseOpened, setIsCaseOpened] = useUnlockStarState(false);
    const contentAnim = useUnlockStarState(new Animated.Value(0))[0];
    const unlockStarDims = UnlockStarDims.get('window');
    const [showContent, setShowContent] = useUnlockStarState(false);
    const scaleAnim = useUnlockStarState(new Animated.Value(1))[0];

    useUnlockStarEffect(() => {
        const fetchStars = async () => {
            const stars = await AsyncStorage.getItem('userUnlockTheStarsAmount');
            setUserUnlockTheStarsAmount(parseInt(stars || '0', 10));
        };
        fetchStars();
    }, []);

    const currentCase = caseTypes[selectedCaseIdx];
    const isOpened = userUnlockTheStarsAmount >= 10;

    const handleCasePress = async () => {
        if (userUnlockTheStarsAmount >= 10 && !isCaseOpened) {
            setIsCaseOpened(true);
            setUserUnlockTheStarsAmount((prev: number) => prev - 10);
            await AsyncStorage.setItem('userUnlockTheStarsAmount', (userUnlockTheStarsAmount - 10).toString());
            // Pick random prize
            let prizeArr = goldPrizes;
            if (currentCase.key === 'blue') prizeArr = bluePrizes;
            if (currentCase.key === 'purple') prizeArr = purplePrizes;
            const randomPrize = prizeArr[Math.floor(Math.random() * prizeArr.length)];
            setRewardText(randomPrize);
            Animated.sequence([
                Animated.timing(scaleAnim, {
                    toValue: 1.25,
                    duration: 350,
                    useNativeDriver: true,
                }),
                Animated.timing(scaleAnim, {
                    toValue: 1,
                    duration: 250,
                    useNativeDriver: true,
                }),
            ]).start(() => {
                setShowContent(true);
                Animated.timing(contentAnim, {
                    toValue: 1,
                    duration: 400,
                    useNativeDriver: true,
                }).start();
            });
        }
    };

    const handleCloseContent = () => {
        Animated.timing(contentAnim, {
            toValue: 0,
            duration: 250,
            useNativeDriver: true,
        }).start(() => setShowContent(false));
        setIsCaseOpened(false);
    };

    return (

        <UnlockStarSafe style={{ flex: 1, backgroundColor: 'transparent' }}>
            {/* Top selector - styled as on screenshot */}
            <UnlockStarBox style={{
                borderColor: '#FFD700',
                justifyContent: 'center',
                alignItems: 'center',
                marginTop: 25,
                borderWidth: 2,
                flexDirection: 'row',
                height: unlockStarDims.height * 0.08,
                position: 'relative',
                overflow: 'hidden',
                borderRadius: unlockStarDims.width * 0.059,
                backgroundColor: 'rgba(0,0,0,0.7)',
                marginHorizontal: 16,
            }}>

                {/* Gradient highlight for selected (no borderRadius) */}
                <LinearGradient
                    colors={['#BB862A', '#C48E24', '#DBA414', '#F0B706', '#FEF387', '#F0B706', '#ECCB64', '#BB862A']}
                    locations={[0, 0.05, 0.12, 0.17, 0.44, 0.73, 0.89, 1]}
                    start={{ x: 0, y: 0.5 }}
                    end={{ x: 1, y: 0.5 }}
                    style={{
                        zIndex: 1,
                        left: `${selectedCaseIdx * 33.33}%`,
                        height: '100%',
                        width: '33.33%',
                        position: 'absolute',
                    }}
                />
                {caseTypes.map((c, idx) => (
                    <UnlockStarBox key={c.key} style={{ flex: 1, height: '100%', justifyContent: 'center', alignItems: 'center', position: 'relative' }}>
                        <UnlockStarPress
                            onPress={() => setSelectedCaseIdx(idx)}
                            style={{
                                backgroundColor: 'transparent',
                                height: '100%',
                                justifyContent: 'center',
                                alignItems: 'center',
                                zIndex: 2,
                                borderRadius: 0,
                                width: '100%',
                            }}
                        >
                            <UnlockStarImg
                                source={c.closedImg}
                                style={{ width: unlockStarDims.height * 0.0590034534, height: unlockStarDims.height * 0.0590034534, alignSelf: 'center' }}
                                resizeMode="contain"
                            />
                        </UnlockStarPress>
                        {/* Vertical divider except after last */}
                        {idx < caseTypes.length - 1 && (
                            <UnlockStarBox style={{
                                zIndex: 3,
                                right: 0,
                                height: '100%',
                                borderRadius: 1.5,
                                width: 3,
                                backgroundColor: '#FFD700',
                                position: 'absolute',
                            }} />
                        )}
                    </UnlockStarBox>
                ))}
            </UnlockStarBox>

            {/* Progress */}
            <UnlockStarBox style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'center', marginTop: 32 }}>
                <UnlockStarTxt style={{ fontFamily: fonts.unlockTheStarPoweMontserBold, fontSize: 24, color: 'white' }}>Progress:</UnlockStarTxt>
                <UnlockStarImg source={require('../UnlockTheStarPowerAssets/UnlockTheStarPowerImages/starGold.png')} style={{ width: 32, height: 32, marginHorizontal: 8 }} />
                <UnlockStarTxt style={{ fontFamily: fonts.unlockTheStarPoweMontserBold, fontSize: 24, color: 'white' }}>{userUnlockTheStarsAmount}/10</UnlockStarTxt>
            </UnlockStarBox>

            {/* Big case image with shadow under image and black background */}
            <UnlockStarPress
                activeOpacity={0.7}
                onPress={handleCasePress}
                style={{
                    alignSelf: 'center',
                    height: unlockStarDims.width * 0.88,
                    borderRadius: 20,
                    marginTop: unlockStarDims.height * 0.04,
                    borderColor: '#FFD700',
                    backgroundColor: '#111',
                    justifyContent: 'center',
                    borderWidth: 1,
                    alignItems: 'center',
                    width: unlockStarDims.width * 0.88,
                }}>
                {/* Shadow under image */}
                <Animated.View style={{
                    transform: [{ scale: scaleAnim }],
                    height: unlockStarDims.width * 0.8,
                    borderRadius: unlockStarDims.width * 0.16,
                    justifyContent: 'center',
                    shadowOffset: { width: 0, height: 0 },
                    shadowOpacity: 0.7,
                    shadowRadius: unlockStarDims.width * 0.08,
                    shadowColor: currentCase.key === 'gold' ? '#FFD700' : currentCase.key === 'blue' ? '#00BFFF' : '#800080',
                    zIndex: 0,
                    alignItems: 'center',
                    width: unlockStarDims.width * 0.8,
                }} >
                    <UnlockStarImg
                        source={isCaseOpened ? currentCase.openedImg : currentCase.closedImg}
                        style={{
                            width: unlockStarDims.width * 0.68, height: unlockStarDims.width * 0.68, zIndex: 1,
                        }}
                        resizeMode="contain"
                    />
                </Animated.View>
                {/* Animated content view (fly out) */}
                {showContent && (
                    <UnlockStarNoTouch onPress={handleCloseContent}>
                        <UnlockStarBox style={{
                            zIndex: 10,
                            width: unlockStarDims.width,
                            backgroundColor: 'rgba(0,0,0,0.6)',
                            height: unlockStarDims.height,
                            alignItems: 'center',
                            justifyContent: 'center',
                            position: 'absolute',
                        }}>
                            <BlurView
                                style={{
                                    position: 'absolute',
                                    width: unlockStarDims.width,
                                    height: unlockStarDims.height,
                                }}
                                accessible={false}
                                blurAmount={10}
                                reducedTransparencyFallbackColor="white"
                                blurRadius={3}
                                overlayColor={'rgba(0,0,0,0.6)'}
                                downsampleFactor={10}
                                blurType="dark"
                            />
                            <Animated.View style={{
                                position: 'absolute',
                                zIndex: 10,
                                left: 0,
                                right: 0,
                                justifyContent: 'center',
                                alignItems: 'center',
                                bottom: 0,
                                opacity: contentAnim,
                                transform: [{ scale: contentAnim.interpolate({ inputRange: [0, 1], outputRange: [0.7, 1] }) }],
                                top: 0,
                            }}>
                                {/* Main content box with black background and yellow border */}
                                <UnlockStarBox style={{
                                    paddingHorizontal: 12,
                                    borderRadius: 25,
                                    backgroundColor: '#111',
                                    borderWidth: 2,
                                    paddingVertical: 25,
                                    borderColor: '#FFD700',
                                    alignItems: 'center',
                                    width: unlockStarDims.width * 0.9,
                                }}>
                                    <UnlockStarImg source={require('../UnlockTheStarPowerAssets/UnlockTheStarPowerImages/caseContentPerson.png')} style={{ width: unlockStarDims.width * 0.8, height: unlockStarDims.height * 0.25, borderRadius: 24, marginBottom: 18 }} resizeMode='contain' />
                                    <UnlockStarTxt style={{ fontFamily: fonts.unlockTheStarPoweMontserBold, paddingVertical: unlockStarDims.height * 0.023, fontSize: unlockStarDims.width * 0.05, color: 'white', textAlign: 'center', marginBottom: 24, marginHorizontal: 12 }}>
                                        {rewardText}
                                    </UnlockStarTxt>
                                    {/* Buttons */}
                                    <UnlockStarBox style={{ flexDirection: 'row', justifyContent: 'space-between', width: '90%' }}>
                                        <UnlockStarPowerGradientButton
                                            text="Share"
                                            onUnlockPressStar={() => {
                                                Share.share({ message: 'Smile - and the world will respond to you in kind.' });
                                            }}
                                            textStyle={{ fontSize: unlockStarDims.width * 0.055 }}
                                            style={{ marginTop: unlockStarDims.height * 0.01 }}
                                            height={unlockStarDims.height * 0.043}
                                            width={unlockStarDims.width * 0.35}
                                        />
                                        <UnlockStarPowerGradientButton
                                            width={unlockStarDims.width * 0.35}
                                            textStyle={{ fontSize: unlockStarDims.width * 0.055 }}
                                            onUnlockPressStar={handleCloseContent}
                                            style={{ marginTop: unlockStarDims.height * 0.01 }}
                                            height={unlockStarDims.height * 0.043}
                                            text="Close"
                                        />
                                    </UnlockStarBox>
                                </UnlockStarBox>
                            </Animated.View>
                        </UnlockStarBox>
                    </UnlockStarNoTouch>
                )}
            </UnlockStarPress>
        </UnlockStarSafe>
    );
};

export default UnlockTheStarCasesPower;
