import { unlockTheStarMotivations as unlockStarMotives } from '../UnlockTheStarDataPower/unlockTheStarMotivations';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { launchImageLibrary as unlockStarLaunchGallery } from 'react-native-image-picker';
import React, { useState as useUnlockStarState, useEffect as useUnlockStarEffect } from 'react';
import UnlockStarPowerGradientButton from '../UnlockTheStarPowerComponents/UnlockStarPowerGradientButton';
import {
    View as UnlockStarBox,
    Dimensions as UnlockStarDims,
    SafeAreaView as UnlockStarSafe,
    TouchableWithoutFeedback as UnlockStarNoTouch,
    TouchableOpacity as UnlockStarPress,
    Image as UnlockStarImg,
    TextInput as UnlockStarInput,
    Text as UnlockStarTxt,
    Share,
} from 'react-native';

interface IUnlockStarProps {
    activeScreen: string;
    setActiveScreen: (screen: string) => void;
}

const unlockStarDescription =
    "Unlock The Star Power is your cosmic companion for achievements. Choose tasks by difficulty, gather stars of various colors, and unlock safes filled with motivational quotes, tips, and bonuses.";

const UnlockTheStarHomePower: React.FC<IUnlockStarProps> = ({ setActiveScreen }) => {
    const [user, setUser] = useUnlockStarState<{ name: string; photo: string } | null>(null);
    const [editPhoto, setEditPhoto] = useUnlockStarState<string | null>(null);
    const [editMode, setEditMode] = useUnlockStarState(false);
    const [editName, setEditName] = useUnlockStarState('');

    const unlockStarDims = UnlockStarDims.get('window');

    useUnlockStarEffect(() => {
        AsyncStorage.getItem('starPowerUser').then((data) => {
            if (data) setUser(JSON.parse(data));
        });
    }, []);

    const handleEditUser = () => {
        setEditMode(true);
        setEditName(user?.name || '');
        setEditPhoto(user?.photo || null);
    };

    const handleSaveUser = async () => {
        const updatedUser = { name: editName.trim(), photo: editPhoto };
        await AsyncStorage.setItem('starPowerUser', JSON.stringify(updatedUser));
        setUser(updatedUser);
        setEditMode(false);
    };

    const handlePickPhoto = async () => {
        const result = await unlockStarLaunchGallery({ mediaType: 'photo' });
        if (result.assets && result.assets.length > 0) {
            setEditPhoto(result.assets[0].uri);
        }
    };

    const todayIndex = new Date().getDate() % unlockStarMotives.length;
    const todayMotivation = unlockStarMotives[todayIndex];

    return (
        <UnlockStarNoTouch onPress={() => setEditMode(false)}>
            <UnlockStarSafe style={{ flex: 1 }}>
                <UnlockStarBox style={{ flex: 1 }}>
                    {/* User Profile */}
                    {user && (
                        <UnlockStarBox
                            style={{
                                shadowOpacity: 0.3,
                                marginTop: unlockStarDims.height * 0.03,
                                backgroundColor: 'rgba(0,0,0,0.97)',
                                borderRadius: unlockStarDims.width * 0.06,
                                shadowColor: '#FFD700',
                                borderWidth: 0.7,
                                borderColor: '#FFD700',
                                padding: unlockStarDims.width * 0.04,
                                elevation: 6,
                                alignItems: 'center',
                                justifyContent: 'flex-start',
                                flexDirection: 'row',
                                shadowRadius: 10,
                                margin: unlockStarDims.width * 0.03,
                            }}
                        >
                            <UnlockStarPress onPress={editMode ? handlePickPhoto : undefined}>
                                <UnlockStarImg
                                    source={{ uri: editMode ? editPhoto || user.photo : user.photo }}
                                    style={{
                                        marginRight: unlockStarDims.width * 0.04,
                                        height: unlockStarDims.width * 0.22,
                                        backgroundColor: '#fff',
                                        borderRadius: unlockStarDims.width * 0.06,
                                        width: unlockStarDims.width * 0.22,
                                    }}
                                    resizeMode="cover"
                                />
                            </UnlockStarPress>
                            <UnlockStarBox style={{ flex: 1, alignItems: 'center' }}>
                                <UnlockStarTxt
                                    style={{
                                        color: '#FFD700',
                                        fontSize: unlockStarDims.width * 0.055,
                                        fontWeight: '600',
                                        marginBottom: 2,
                                    }}
                                >
                                    Congratulations,
                                </UnlockStarTxt>
                                {editMode ? (
                                    <UnlockStarInput
                                        value={editName}
                                        onChangeText={setEditName}
                                        maxLength={19}
                                        style={{
                                            marginBottom: unlockStarDims.height * 0.01,
                                            fontSize: unlockStarDims.width * 0.06,
                                            fontWeight: 'bold',
                                            borderRadius: 12,
                                            color: '#fff',
                                        }}
                                    />
                                ) : (
                                    <UnlockStarTxt
                                        style={{
                                            marginBottom: unlockStarDims.height * 0.01,
                                            fontSize: unlockStarDims.width * 0.06,
                                            color: '#fff',
                                            fontWeight: 'bold',
                                        }}
                                    >
                                        {user.name}
                                    </UnlockStarTxt>
                                )}
                                <UnlockStarPowerGradientButton
                                    text={editMode ? 'Save' : 'Edit'}
                                    textStyle={{ fontSize: unlockStarDims.width * 0.045 }}
                                    width={unlockStarDims.width * 0.4}
                                    style={{ borderRadius: unlockStarDims.width * 0.1 }}
                                    height={unlockStarDims.height * 0.044}
                                    onUnlockPressStar={editMode ? handleSaveUser : handleEditUser}
                                />
                            </UnlockStarBox>
                        </UnlockStarBox>
                    )}

                    {/* Daily Motivation */}
                    <UnlockStarBox
                        style={{
                            elevation: 6,
                            backgroundColor: 'rgba(0,0,0,0.97)',
                            borderRadius: unlockStarDims.width * 0.06,
                            borderWidth: 0.7,
                            shadowRadius: 10,
                            borderColor: '#FFD700',
                            padding: unlockStarDims.width * 0.04,
                            marginBottom: unlockStarDims.height * 0.02,
                            shadowColor: '#FFD700',
                            shadowOpacity: 0.3,
                            marginHorizontal: unlockStarDims.width * 0.07,
                        }}
                    >
                        <UnlockStarTxt
                            style={{
                                color: '#FFD700',
                                fontSize: unlockStarDims.width * 0.055,
                                fontWeight: 'bold',
                                marginBottom: 8,
                                textAlign: 'center',
                            }}
                        >
                            Motivation for today:
                        </UnlockStarTxt>
                        <UnlockStarTxt
                            style={{
                                color: '#fff',
                                fontSize: unlockStarDims.width * 0.045,
                                textAlign: 'center',
                            }}
                        >
                            {todayMotivation}
                        </UnlockStarTxt>
                    </UnlockStarBox>

                    {/* App Description */}
                    <UnlockStarBox
                        style={{
                            elevation: 6,
                            backgroundColor: 'rgba(0,0,0,0.97)',
                            shadowRadius: 10,
                            borderRadius: unlockStarDims.width * 0.06,
                            shadowOpacity: 0.3,
                            borderColor: '#FFD700',
                            padding: unlockStarDims.width * 0.04,
                            marginBottom: unlockStarDims.height * 0.02,
                            alignItems: 'center',
                            shadowColor: '#FFD700',
                            marginHorizontal: unlockStarDims.width * 0.03,
                            borderWidth: 0.7,
                        }}
                    >
                        <UnlockStarBox
                            style={{
                                flexDirection: 'row',
                                justifyContent: 'center',
                                alignItems: 'center',
                                marginBottom: 10,
                            }}
                        >
                            <UnlockStarImg
                                style={{ width: unlockStarDims.width * 0.12, height: unlockStarDims.width * 0.12, marginHorizontal: 8 }}
                                source={require('../UnlockTheStarPowerAssets/UnlockTheStarPowerImages/starBlue.png')}
                                resizeMode='contain'
                            />
                            <UnlockStarImg
                                style={{ width: unlockStarDims.width * 0.16, height: unlockStarDims.width * 0.16, marginHorizontal: 8 }}
                                source={require('../UnlockTheStarPowerAssets/UnlockTheStarPowerImages/starGold.png')}
                                resizeMode='contain'
                            />
                            <UnlockStarImg
                                style={{ width: unlockStarDims.width * 0.12, height: unlockStarDims.width * 0.12, marginHorizontal: 8 }}
                                source={require('../UnlockTheStarPowerAssets/UnlockTheStarPowerImages/starPurple.png')}
                                resizeMode='contain'
                            />
                        </UnlockStarBox>
                        <UnlockStarTxt
                            style={{
                                marginBottom: 12,
                                fontSize: unlockStarDims.width * 0.045,
                                color: '#fff',
                                textAlign: 'center',
                            }}
                        >
                            {unlockStarDescription}
                        </UnlockStarTxt>
                        <UnlockStarPowerGradientButton
                            style={{ alignSelf: 'center' }}
                            width={unlockStarDims.width * 0.38}
                            onUnlockPressStar={() => {
                                Share.share({
                                    message: unlockStarDescription,
                                })
                            }}
                            textStyle={{ fontSize: unlockStarDims.width * 0.045 }}
                            height={unlockStarDims.height * 0.055}
                            text="Share"
                        />
                    </UnlockStarBox>
                </UnlockStarBox>
            </UnlockStarSafe>
        </UnlockStarNoTouch>
    );
};

export default UnlockTheStarHomePower;
