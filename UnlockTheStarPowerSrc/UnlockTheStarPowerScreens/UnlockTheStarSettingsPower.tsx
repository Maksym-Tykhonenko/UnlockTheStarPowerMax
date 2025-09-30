import React, { useState as useUnlockStarState, useEffect as useUnlockStarEffect } from 'react';
import { fonts } from '../fonts';
import {
    Dimensions as UnlockStarDims,
    Text as UnlockStarTxt,
    Image as UnlockStarImg,
    View as UnlockStarBox,
    TouchableOpacity as UnlockStarPress,
    SafeAreaView as UnlockStarSafe,
    Share,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { BlurView } from '@react-native-community/blur';
import UnlockStarPowerGradientButton from '../UnlockTheStarPowerComponents/UnlockStarPowerGradientButton';

const UnlockTheStarSettingsPower: React.FC = () => {
    const [notificationsOn, setNotificationsOn] = useUnlockStarState(true);
    const [showClearModal, setShowClearModal] = useUnlockStarState(false);
    const unlockStarDims = UnlockStarDims.get('window');

    useUnlockStarEffect(() => {
        const fetchSettings = async () => {
            const notif = await AsyncStorage.getItem('notificationsOn');
            setNotificationsOn(notif === 'true');
        };
        fetchSettings();
    }, []);


    const toggleNotifications = async () => {
        setNotificationsOn((prev: boolean) => {
            AsyncStorage.setItem('notificationsOn', (!prev).toString());
            return !prev;
        });
    };

    const clearProgress = async () => {
        setShowClearModal(true);
    };

    const confirmClearProgress = async () => {
        await AsyncStorage.setItem('userUnlockTheStarsAmount', '0');
        setShowClearModal(false);
    };

    const cancelClearProgress = () => {
        setShowClearModal(false);
    };

    return (
        <UnlockStarSafe style={{ flex: 1, backgroundColor: 'transparent' }}>
            <UnlockStarBox
                style={{
                    alignItems: 'center',
                    marginBottom: unlockStarDims.height * 0.025,
                    marginTop: unlockStarDims.height * 0.05,
                    shadowColor: '#FFD700',
                    shadowRadius: unlockStarDims.width * 0.08,
                    shadowOpacity: 0.95,
                    elevation: 8,
                }}
            >
                <UnlockStarImg
                    source={require('../UnlockTheStarPowerAssets/UnlockTheStarPowerImages/starLogo.png')}
                    style={{
                        height: unlockStarDims.width * 0.42,
                        marginBottom: unlockStarDims.height * 0.015,
                        width: unlockStarDims.width * 0.42,
                    }}
                    resizeMode="contain"
                />
            </UnlockStarBox>
            {/* Settings block */}
            <UnlockStarBox style={{
                paddingVertical: unlockStarDims.height * 0.07,
                borderRadius: unlockStarDims.width * 0.07,
                borderWidth: 2,
                marginTop: unlockStarDims.height * 0.01,
                borderColor: '#FFD700',
                marginHorizontal: 16,
                paddingHorizontal: unlockStarDims.width * 0.07,
                backgroundColor: '#111',
            }}>
                {/* Notification */}
                <UnlockStarBox style={{ flexDirection: 'row', alignItems: 'center', marginBottom: unlockStarDims.height * 0.03 }}>
                    <UnlockStarTxt style={{ fontFamily: fonts.unlockTheStarPoweMontserBold, fontSize: unlockStarDims.width * 0.055, color: 'white', flex: 1 }}>Notification:</UnlockStarTxt>
                    <UnlockStarPress onPress={toggleNotifications} style={{ borderRadius: 12, backgroundColor: notificationsOn ? '#95FF00' : '#FF0004', paddingHorizontal: 18, paddingVertical: 8 }}>
                        <UnlockStarTxt style={{ fontFamily: fonts.unlockTheStarPoweMontserBold, fontSize: unlockStarDims.width * 0.045, color: '#222' }}>{notificationsOn ? 'On' : 'Off'}</UnlockStarTxt>
                    </UnlockStarPress>
                </UnlockStarBox>
                {/* Clear progress */}
                <UnlockStarBox style={{ flexDirection: 'row', alignItems: 'center', marginBottom: unlockStarDims.height * 0.03 }}>
                    <UnlockStarTxt style={{ fontFamily: fonts.unlockTheStarPoweMontserBold, fontSize: unlockStarDims.width * 0.055, color: 'white', flex: 1 }}>Clear progress:</UnlockStarTxt>
                    <LinearGradient
                        colors={['#BB862A', '#C48E24', '#DBA414', '#F0B706', '#FEF387', '#F0B706', '#ECCB64', '#BB862A']}
                        locations={[0, 0.05, 0.12, 0.17, 0.44, 0.73, 0.89, 1]}
                        start={{ x: 0, y: 0.5 }}
                        end={{ x: 1, y: 0.5 }}
                        style={{ borderRadius: 12 }}
                    >
                        <UnlockStarPress onPress={clearProgress} style={{ borderRadius: 12, paddingHorizontal: 18, height: unlockStarDims.height * 0.05, alignItems: 'center', justifyContent: 'center' }}>
                            <UnlockStarImg source={require('../UnlockTheStarPowerAssets/UnlockTheStarPowerIcons/unlockClearIcon.png')} style={{ width: 28, height: 28 }} resizeMode='contain' />
                        </UnlockStarPress>
                    </LinearGradient>
                </UnlockStarBox>
                {/* Share the app */}
                <UnlockStarBox style={{ flexDirection: 'row', alignItems: 'center' }}>
                    <UnlockStarTxt style={{ fontFamily: fonts.unlockTheStarPoweMontserBold, fontSize: unlockStarDims.width * 0.055, color: 'white', flex: 1 }}>Share the app:</UnlockStarTxt>
                    <LinearGradient
                        colors={['#BB862A', '#C48E24', '#DBA414', '#F0B706', '#FEF387', '#F0B706', '#ECCB64', '#BB862A']}
                        locations={[0, 0.05, 0.12, 0.17, 0.44, 0.73, 0.89, 1]}
                        start={{ x: 0, y: 0.5 }}
                        end={{ x: 1, y: 0.5 }}
                        style={{ borderRadius: 12 }}
                    >
                        <UnlockStarPress onPress={() => Share.share({ message: 'Try Unlock The Star Power app!' })} style={{ borderRadius: 12, paddingHorizontal: 18, height: unlockStarDims.height * 0.05, alignItems: 'center', justifyContent: 'center' }}>
                            <UnlockStarImg source={require('../UnlockTheStarPowerAssets/UnlockTheStarPowerIcons/unlockShare.png')} style={{ width: 28, height: 28 }} resizeMode='contain' />
                        </UnlockStarPress>
                    </LinearGradient>
                </UnlockStarBox>
            </UnlockStarBox>
            {/* Modal for clear progress confirmation */}
            {showClearModal && (
                <UnlockStarBox style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    justifyContent: 'center',
                    alignItems: 'center',
                    zIndex: 100,
                }}>
                    <BlurView
                        style={{ position: 'absolute', width: unlockStarDims.width, height: unlockStarDims.height }}
                        blurType="dark"
                        blurAmount={3}
                        reducedTransparencyFallbackColor="#111"
                    />
                    <UnlockStarBox style={{
                        backgroundColor: '#111',
                        borderWidth: 2,
                        borderColor: '#FFD700',
                        padding: unlockStarDims.width * 0.07,
                        width: unlockStarDims.width,
                        alignItems: 'center',
                        borderLeftWidth: 0,
                        borderRightWidth: 0,
                    }}>
                        <UnlockStarTxt style={{ fontFamily: fonts.unlockTheStarPoweMontserBold, fontSize: unlockStarDims.width * 0.055, color: 'white', textAlign: 'center', marginBottom: 24 }}>
                            Are you sure you want to delete progress?
                        </UnlockStarTxt>
                        <UnlockStarBox style={{ flexDirection: 'row', justifyContent: 'space-between', width: '100%' }}>
                            {/* <LinearGradient
                                colors={['#BB862A', '#C48E24', '#DBA414', '#F0B706', '#FEF387', '#F0B706', '#ECCB64', '#BB862A']}
                                locations={[0, 0.05, 0.12, 0.17, 0.44, 0.73, 0.89, 1]}
                                start={{ x: 0, y: 0.5 }}
                                end={{ x: 1, y: 0.5 }}
                                style={{ borderRadius: 20, flex: 1, marginRight: 16 }}
                            >
                                <UnlockStarPress onPress={confirmClearProgress} style={{ borderRadius: 20, paddingVertical: 12 }}>
                                    <UnlockStarTxt style={{ fontFamily: fonts.unlockTheStarPoweMontserBold, fontSize: unlockStarDims.width * 0.05, color: '#222', textAlign: 'center' }}>Yes</UnlockStarTxt>
                                </UnlockStarPress>
                            </LinearGradient> */}
                            <UnlockStarPowerGradientButton
                                text="Yes"
                                onUnlockPressStar={confirmClearProgress}
                                textStyle={{ fontSize: unlockStarDims.width * 0.055 }}
                                height={unlockStarDims.height * 0.053}
                                width={unlockStarDims.width * 0.37}
                            />

                            <UnlockStarPowerGradientButton
                                text="No"
                                onUnlockPressStar={cancelClearProgress}
                                textStyle={{ fontSize: unlockStarDims.width * 0.055 }}
                                height={unlockStarDims.height * 0.053}
                                width={unlockStarDims.width * 0.37}
                            />
                            {/* <LinearGradient
                                colors={['#BB862A', '#C48E24', '#DBA414', '#F0B706', '#FEF387', '#F0B706', '#ECCB64', '#BB862A']}
                                locations={[0, 0.05, 0.12, 0.17, 0.44, 0.73, 0.89, 1]}
                                start={{ x: 0, y: 0.5 }}
                                end={{ x: 1, y: 0.5 }}
                                style={{ borderRadius: 20, flex: 1 }}
                            >
                                <UnlockStarPress onPress={cancelClearProgress} style={{ borderRadius: 20, paddingVertical: 12 }}>
                                    <UnlockStarTxt style={{ fontFamily: fonts.unlockTheStarPoweMontserBold, fontSize: unlockStarDims.width * 0.05, color: '#222', textAlign: 'center' }}>No</UnlockStarTxt>
                                </UnlockStarPress>
                            </LinearGradient> */}
                        </UnlockStarBox>
                    </UnlockStarBox>
                </UnlockStarBox>
            )}
        </UnlockStarSafe>
    );
};

export default UnlockTheStarSettingsPower;
