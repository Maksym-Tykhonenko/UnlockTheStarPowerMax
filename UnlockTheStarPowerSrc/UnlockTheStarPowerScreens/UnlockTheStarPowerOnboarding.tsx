import React from 'react';
import {
    View as UnlockStarPowerBox,
    Image as UnlockStarPowerImg,
    Text as UnlockStarPowerTxt,
    Dimensions as UnlockStarPowerDims,
    Pressable as UnlockStarPowerPress,
    Platform,
} from 'react-native';
import { useNavigation as useUnlockStarPowerNav } from '@react-navigation/native';
import { useState as useUnlockStarPowerState } from 'react';
import LinearGradient from 'react-native-linear-gradient';
import { fonts as unlockFonts } from '../fonts';
import UnlockStarPowerGradientButton from '../UnlockTheStarPowerComponents/UnlockStarPowerGradientButton';

// Слайди для onboarding
const unlockStarPowerSlides = [
    {
        unlockTitle: 'Hello! I am your star guide.',
        unlockDescription: `Here, each of your tasks turns into a shining star that you can save in your star safe.
Ready to start your journey?`,
        unlockImage: require('../UnlockTheStarPowerAssets/UnlockTheStarPowerImages/unlockManImages/unlockManOnIma1.png'),
    },
    {
        unlockTitle: 'We have three types of stars:',
        unlockDescription: `Yellow — easy daily tasks.
Blue — medium challenges.
Purple — special, most difficult challenges.
Choose your star — and go ahead and complete it!`,
        unlockImage: require('../UnlockTheStarPowerAssets/UnlockTheStarPowerImages/unlockManImages/unlockManOnIma2.png'),
    },
    {
        unlockTitle: 'Each collected star is stored in a safe of its color.',
        unlockDescription: `When you open a safe, you will receive a reward: a quote, advice or a special bonus.
The rarer the star — the more valuable the safe!`,
        unlockImage: require('../UnlockTheStarPowerAssets/UnlockTheStarPowerImages/unlockManImages/unlockManOnIma3.png'),
    },
    {
        unlockTitle: 'Each completed task is another step towards your starry sky.',
        unlockDescription: `Choose your first task and get your first star right now.
Your safe is waiting to be replenished!`,
        unlockImage: require('../UnlockTheStarPowerAssets/UnlockTheStarPowerImages/unlockManImages/unlockManOnIma4.png'),
    },
];

const UnlockTheStarPowerOnboarding: React.FC = () => {
    const navHandler = useUnlockStarPowerNav();
    const [stepIndex, setStepIndex] = useUnlockStarPowerState(0);

    const pressUnlockTheStarNastypnyiSlide = () => {
        if (stepIndex < unlockStarPowerSlides.length - 1) {
            setStepIndex(stepIndex + 1);
        } else {
            navHandler.replace?.('UnlockTheStarPowerRegSign');
        }
    };
    const unlockMetricsStar = UnlockStarPowerDims.get('window');


    const renderCurrentSlide = () => {
        const slide = unlockStarPowerSlides[stepIndex];
        return (
            <>
                <UnlockStarPowerImg
                    source={slide.unlockImage}
                    style={{
                        width: unlockMetricsStar.width,
                        height: unlockMetricsStar.height * 0.74,
                    }}
                    resizeMode="stretch"
                />
                <UnlockStarPowerBox
                    style={{
                        position: 'absolute',
                        bottom: 0,
                        width: unlockMetricsStar.width,
                        height: unlockMetricsStar.height * 0.32,
                        backgroundColor: 'rgba(0,0,0,0.95)',
                        borderTopLeftRadius: unlockMetricsStar.width * 0.07,
                        borderTopRightRadius: unlockMetricsStar.width * 0.07,
                        alignItems: 'center',
                        borderWidth: unlockMetricsStar.width * 0.003,
                        borderColor: '#F0B706',
                        borderBottomWidth: 0,
                        paddingHorizontal: unlockMetricsStar.width * 0.07,
                        paddingVertical: unlockMetricsStar.height * 0.02,
                    }}
                >
                    <UnlockStarPowerTxt
                        style={{
                            marginBottom: unlockMetricsStar.height * 0.018,
                            fontFamily: unlockFonts.unlockTheStarPoweMontserBold,
                            textAlign: 'center',
                            color: '#fff',
                            fontSize: unlockMetricsStar.width * 0.059,
                        }}
                        adjustsFontSizeToFit
                        numberOfLines={2}
                    >
                        {slide.unlockTitle}
                    </UnlockStarPowerTxt>
                    <UnlockStarPowerTxt
                        style={{
                            fontFamily: unlockFonts.unlockTheStarPoweMontserRegular,
                            textAlign: 'center',
                            fontSize: unlockMetricsStar.width * 0.039,
                            color: '#fff',
                        }}
                    >
                        {slide.unlockDescription}
                    </UnlockStarPowerTxt>

                    <UnlockStarPowerGradientButton
                        text="Go"
                        onUnlockPressStar={pressUnlockTheStarNastypnyiSlide}
                        width={unlockMetricsStar.width * 0.7}
                        height={unlockMetricsStar.height * 0.07}
                        style={{ position: 'absolute', bottom: Platform.OS === 'ios' ? unlockMetricsStar.height * 0.043 : unlockMetricsStar.height * 0.025 }}
                        textStyle={{ fontSize: unlockMetricsStar.width * 0.05 }}
                    />
                </UnlockStarPowerBox>
            </>
        );
    };

    return (
        <UnlockStarPowerBox style={{ flex: 1, alignItems: 'center' }}>
            {renderCurrentSlide()}
        </UnlockStarPowerBox>
    );
};

export default UnlockTheStarPowerOnboarding;
