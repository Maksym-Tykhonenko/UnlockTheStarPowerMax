import AsyncStorage from '@react-native-async-storage/async-storage';
import { fonts } from '../fonts';
import UnlockStarPowerGradientButton from '../UnlockTheStarPowerComponents/UnlockStarPowerGradientButton';
import React, { useState as useUnlockStarState, useEffect as useUnlockStarEffect } from 'react';
import {
    Share,
    TouchableOpacity as UnlockStarPress,
    Image as UnlockStarImg,
    View as UnlockStarBox,
    Text as UnlockStarTxt,
    SafeAreaView as UnlockStarSafe,
    Dimensions as UnlockStarDims,
} from 'react-native';
import { goldStarChest, blueStarChest, purpleStarChest } from '../UnlockTheStarDataPower/unlockTheStarTasks';

interface IUnlockStarProps {
    activeScreen: string;
    setActiveScreen: (screen: string) => void;
}

const starTypes = [
    {
        key: 'blue',
        image: require('../UnlockTheStarPowerAssets/UnlockTheStarPowerImages/starBlue.png'),
        description:
            'Tasks that require more time or effort. They train discipline and expand your capabilities.',
    },
    {
        key: 'gold',
        image: require('../UnlockTheStarPowerAssets/UnlockTheStarPowerImages/starGold.png'),
        description:
            'These are simple, quick actions that help you keep your momentum going and stay motivated. They take little time, but they bring steady progress.',
    },
    {
        key: 'purple',
        image: require('../UnlockTheStarPowerAssets/UnlockTheStarPowerImages/starPurple.png'),
        description:
            'These are the most valuable tasks that require concentration, patience, and strong desire.',
    },
];

const infoIcon = require('../UnlockTheStarPowerAssets/UnlockTheStarPowerIcons/infoIcon.png');
const closeIcon = require('../UnlockTheStarPowerAssets/UnlockTheStarPowerIcons/closeIcon.png');

const UnlockTheStarTasksPower: React.FC<IUnlockStarProps> = ({ setActiveScreen }) => {
    const unlockStarDims = UnlockStarDims.get('window');
    const [selectedIdx, setSelectedIdx] = useUnlockStarState(1); // gold by default
    const [showInfo, setShowInfo] = useUnlockStarState<number | null>(null);
    const [showTasks, setShowTasks] = useUnlockStarState(false);
    const [tasks, setTasks] = useUnlockStarState<string[]>([]);
    const [selectedTaskIdx, setSelectedTaskIdx] = useUnlockStarState<number | null>(null);
    // Нові стани для таймера та завершення
    const [isTaskStarted, setIsTaskStarted] = useUnlockStarState(false);
    const [timer, setTimer] = useUnlockStarState(900); // 15 хвилин у секундах 900
    const [isTimerFinished, setIsTimerFinished] = useUnlockStarState(false);
    const [isTaskCompleted, setIsTaskCompleted] = useUnlockStarState(false);
    const [isTimerRunning, setIsTimerRunning] = useUnlockStarState(false);

    const getTasksArray = () => {
        if (starTypes[selectedIdx].key === 'gold') return goldStarChest;
        if (starTypes[selectedIdx].key === 'blue') return blueStarChest;
        return purpleStarChest;
    };

    const getRandomTasks = () => {
        const arr = getTasksArray();
        const shuffled = arr.sort(() => 0.5 - Math.random());
        return shuffled.slice(0, 3);
    };

    useUnlockStarEffect(() => {
        let interval: any;
        if (isTaskStarted && isTimerRunning && !isTimerFinished) {
            interval = setInterval(() => {
                setTimer((prev) => {
                    if (prev <= 1) {
                        clearInterval(interval);
                        setIsTimerFinished(true);
                        setIsTimerRunning(false);
                        return 0;
                    }
                    return prev - 1;
                });
            }, 1000);
        }
        return () => clearInterval(interval);
    }, [isTaskStarted, isTimerRunning, isTimerFinished]);

    const handleChoose = () => {
        setTasks(getRandomTasks());
        setShowTasks(true);
        setSelectedTaskIdx(null);
        setIsTaskStarted(false);
        setIsTimerFinished(false);
        setIsTaskCompleted(false);
        setTimer(900);
        setIsTimerRunning(false);
    };

    const handleRegenerate = () => {
        setTasks(getRandomTasks());
        setSelectedTaskIdx(null);
    };

    // Функції для нескінченного скролу
    const getPrevIdx = () => (selectedIdx === 0 ? starTypes.length - 1 : selectedIdx - 1);
    const getNextIdx = () => (selectedIdx === starTypes.length - 1 ? 0 : selectedIdx + 1);

    const incrementUserStars = async () => {
        try {
            const current = await AsyncStorage.getItem('userUnlockTheStarsAmount');
            const newAmount = (parseInt(current || '0', 10) + 1).toString();
            await AsyncStorage.setItem('userUnlockTheStarsAmount', newAmount);
        } catch (e) {
            // handle error if needed
        }
    };

    const getTaskTime = (task: string) => {
        const match = task.match(/(\d+)\s*min/);
        return match ? parseInt(match[1], 10) * 60 : 900;
    };

    // Вираховуємо час для вибраної таски
    const selectedTaskTime = selectedTaskIdx !== null ? getTaskTime(tasks[selectedTaskIdx]) : 900;

    return (
        <UnlockStarSafe style={{ flex: 1, backgroundColor: 'transparent' }}>
            <UnlockStarBox style={{ flex: 1, alignItems: 'center' }}>
                {/* Top bar (тільки для тасків) */}
                {showTasks && (
                    <UnlockStarBox style={{ flexDirection: 'row', alignSelf: 'flex-start', marginLeft: unlockStarDims.width * 0.035, alignItems: 'center', marginTop: unlockStarDims.height * 0.03, marginBottom: unlockStarDims.height * 0.01 }}>
                        <UnlockStarPress
                            onPress={() => (!isTaskStarted && !isTaskCompleted) ? setShowTasks(false) : null}
                            style={{
                                opacity: (isTaskStarted && !isTaskCompleted) ? 0.3 : 1,
                                height: unlockStarDims.height * 0.07,
                                backgroundColor: '#111',
                                marginRight: unlockStarDims.width * 0.04,
                                borderWidth: 0.7,
                                borderColor: '#FFD700',
                                borderRadius: unlockStarDims.width * 0.048,
                                justifyContent: 'center',
                                alignItems: 'center',
                                width: unlockStarDims.width * 0.19,
                            }}
                            disabled={isTaskStarted && !isTaskCompleted}
                        >
                            <UnlockStarImg source={require('../UnlockTheStarPowerAssets/UnlockTheStarPowerIcons/arrowLeftWhite.png')} style={{ width: unlockStarDims.width * 0.07, height: unlockStarDims.width * 0.07 }} resizeMode="contain" />
                        </UnlockStarPress>
                        <UnlockStarBox
                            style={{
                                justifyContent: 'center',
                                borderRadius: unlockStarDims.width * 0.05,
                                borderWidth: 0.7,
                                height: unlockStarDims.height * 0.07,
                                borderColor: '#FFD700',
                                width: unlockStarDims.width * 0.5,
                                backgroundColor: '#111',
                            }}
                        >
                            <UnlockStarTxt style={{
                                fontFamily: fonts.unlockTheStarPoweMontserBold,
                                textAlign: 'center',
                                fontSize: unlockStarDims.width * 0.07,
                                color: '#FFD700',
                                fontWeight: 'bold',
                            }}>
                                Task:
                            </UnlockStarTxt>
                        </UnlockStarBox>
                    </UnlockStarBox>
                )}
                {/* Tasks block (вибір таски) */}
                {showTasks && !isTaskStarted && !isTaskCompleted && (
                    <UnlockStarBox style={{ width: '100%', alignItems: 'center', marginTop: unlockStarDims.height * 0.02 }}>
                        <UnlockStarPress
                            onPress={handleRegenerate}
                            style={{
                                padding: 10,
                                marginBottom: unlockStarDims.height * 0.02,
                                backgroundColor: '#111',
                                borderColor: '#FFD700',
                                borderRadius: unlockStarDims.width * 0.06,
                                borderWidth: 2,
                                alignSelf: 'center',
                            }}
                        >
                            <UnlockStarImg source={require('../UnlockTheStarPowerAssets/UnlockTheStarPowerIcons/refreshIcon.png')} style={{ width: 32, height: 32 }} />
                        </UnlockStarPress>
                        {tasks.map((task, idx) => (
                            <UnlockStarPress
                                key={task}
                                onPress={() => setSelectedTaskIdx(idx)}
                                style={{
                                    justifyContent: 'center',
                                    backgroundColor: '#111',
                                    borderRadius: unlockStarDims.width * 0.06,
                                    height: unlockStarDims.height * 0.13,
                                    borderColor: selectedTaskIdx === idx ? '#FFD700' : '#fff',
                                    padding: 18,
                                    borderWidth: 2,
                                    marginBottom: unlockStarDims.height * 0.018,
                                    alignItems: 'center',
                                    width: unlockStarDims.width * 0.85,
                                }}
                            >
                                <UnlockStarTxt style={{ color: '#fff', fontSize: unlockStarDims.width * 0.05, fontWeight: 'bold', textAlign: 'center' }}>
                                    {task}
                                </UnlockStarTxt>
                            </UnlockStarPress>
                        ))}

                        <UnlockStarPowerGradientButton
                            text="Choose"
                            onUnlockPressStar={() => {
                                if (selectedTaskIdx !== null) {
                                    setIsTaskStarted(true);
                                    setIsTimerFinished(false);
                                    setIsTaskCompleted(false);
                                    setTimer(selectedTaskTime);
                                    setIsTimerRunning(false);
                                }
                            }}
                            textStyle={{ fontSize: unlockStarDims.width * 0.055 }}
                            style={{ marginTop: unlockStarDims.height * 0.01, opacity: selectedTaskIdx !== null ? 1 : 0.5 }}
                            height={unlockStarDims.height * 0.07}
                            width={unlockStarDims.width * 0.7}
                        />
                    </UnlockStarBox>
                )}
                {/* Таймер та блокування виходу */}
                {showTasks && isTaskStarted && !isTimerFinished && !isTaskCompleted && (
                    <UnlockStarBox style={{ flex: 1, width: '100%', alignItems: 'center', }}>
                        <UnlockStarBox style={{
                            backgroundColor: '#111', borderRadius: unlockStarDims.width * 0.06, borderWidth: 2, borderColor: '#FFD700', width: unlockStarDims.width * 0.9, alignItems: 'center', padding: 18, marginBottom: unlockStarDims.height * 0.03, marginTop: unlockStarDims.height * 0.03,
                            height: unlockStarDims.height * 0.19, justifyContent: 'center'
                        }}>
                            <UnlockStarTxt style={{ color: '#fff', fontSize: unlockStarDims.width * 0.05, fontWeight: 'bold', textAlign: 'center' }}>{tasks[selectedTaskIdx ?? 0]}</UnlockStarTxt>
                        </UnlockStarBox>
                        <UnlockStarBox style={{ backgroundColor: '#111', borderRadius: unlockStarDims.width * 0.06, borderWidth: 2, borderColor: '#FFD700', width: unlockStarDims.width * 0.9, alignItems: 'center', padding: 18 }}>
                            <UnlockStarTxt style={{ color: '#fff', fontSize: unlockStarDims.width * 0.045, textAlign: 'center', fontFamily: fonts.unlockTheStarPoweMontserBold, marginBottom: 10 }}>For this task you are given:</UnlockStarTxt>
                            <UnlockStarTxt style={{ color: '#fff', fontSize: unlockStarDims.width * 0.09, fontWeight: 'bold', fontFamily: fonts.unlockTheStarPoweMontserBold, textAlign: 'center', marginBottom: 10 }}>
                                {new Date(timer * 1000).toISOString().substr(14, 5)}
                            </UnlockStarTxt>
                            {!isTimerRunning && (
                                <UnlockStarPowerGradientButton
                                    text="Start"
                                    onUnlockPressStar={() => {
                                        if (selectedTaskIdx !== null) {
                                            setTimer(getTaskTime(tasks[selectedTaskIdx]));
                                        }
                                        setIsTimerRunning(true);
                                    }}
                                    width={unlockStarDims.width * 0.6}
                                    height={unlockStarDims.height * 0.06}
                                    style={{ marginTop: unlockStarDims.height * 0.018, alignSelf: 'center' }}
                                    textStyle={{ fontSize: unlockStarDims.width * 0.055 }}
                                />
                            )}
                        </UnlockStarBox>
                    </UnlockStarBox>
                )}
                {/* Екран після завершення таймера */}
                {showTasks && isTaskStarted && isTimerFinished && !isTaskCompleted && (
                    <UnlockStarBox style={{ flex: 1, width: '100%', alignItems: 'center', justifyContent: 'center' }}>
                        <UnlockStarBox style={{ backgroundColor: '#111', borderRadius: unlockStarDims.width * 0.06, borderWidth: 2, borderColor: '#FFD700', width: unlockStarDims.width * 0.9, alignItems: 'center', padding: 18, marginBottom: unlockStarDims.height * 0.03 }}>
                            <UnlockStarTxt style={{ color: '#fff', fontSize: unlockStarDims.width * 0.05, fontWeight: 'bold', textAlign: 'center' }}>{tasks[selectedTaskIdx ?? 0]}</UnlockStarTxt>
                        </UnlockStarBox>
                        <UnlockStarBox style={{ backgroundColor: '#111', borderRadius: unlockStarDims.width * 0.06, borderWidth: 2, borderColor: '#FFD700', width: unlockStarDims.width * 0.9, alignItems: 'center', padding: 18 }}>
                            <UnlockStarTxt style={{ color: '#fff', fontSize: unlockStarDims.width * 0.045, textAlign: 'center', fontFamily: fonts.unlockTheStarPoweMontserBold, marginBottom: 18 }}>Time is up. Did you complete the task?</UnlockStarTxt>
                            <UnlockStarBox style={{ flexDirection: 'row', justifyContent: 'center', width: '100%' }}>
                                <UnlockStarPowerGradientButton
                                    text="Yes"
                                    onUnlockPressStar={async () => {
                                        await incrementUserStars();
                                        setIsTaskCompleted(true);
                                    }}
                                    width={unlockStarDims.width * 0.32}
                                    height={unlockStarDims.height * 0.06}
                                    style={{ marginRight: unlockStarDims.width * 0.04 }}
                                    textStyle={{ fontSize: unlockStarDims.width * 0.055 }}
                                />
                                <UnlockStarPowerGradientButton
                                    textStyle={{ fontSize: unlockStarDims.width * 0.055 }}
                                    onUnlockPressStar={() => setActiveScreen('Home')}
                                    height={unlockStarDims.height * 0.06}
                                    width={unlockStarDims.width * 0.32}
                                    text="No"
                                />
                            </UnlockStarBox>
                        </UnlockStarBox>
                    </UnlockStarBox>
                )}
                {/* Екран із зіркою */}
                {showTasks && isTaskCompleted && (
                    <UnlockStarBox style={{ flex: 1, width: '100%', alignItems: 'center', justifyContent: 'center', }}>
                        <UnlockStarBox style={{ backgroundColor: '#111', borderRadius: unlockStarDims.width * 0.06, borderWidth: 2, borderColor: '#FFD700', width: unlockStarDims.width * 0.9, alignItems: 'center', padding: 18 }}>
                            <UnlockStarBox style={{
                                overflow: 'visible',
                                shadowColor: starTypes[selectedIdx].key === 'gold' ? '#FFD700' : starTypes[selectedIdx].key === 'blue' ? '#00BFFF' : '#800080',
                                shadowOffset: { width: 0, height: 0 },
                                elevation: 10,
                                shadowOpacity: 0.7,
                                shadowRadius: unlockStarDims.width * 0.08,
                            }}>
                                <UnlockStarImg
                                    source={starTypes[selectedIdx].image}
                                    style={{

                                        width: unlockStarDims.width * 0.32, height: unlockStarDims.width * 0.32, resizeMode: 'contain', marginBottom: 18,
                                    }}
                                    resizeMode='contain'
                                />
                            </UnlockStarBox>
                            <UnlockStarTxt style={{ color: '#fff', fontSize: unlockStarDims.width * 0.05, fontWeight: 'bold', textAlign: 'center', marginBottom: 18, paddingVertical: unlockStarDims.height * 0.04 }}>
                                Congratulations, you received a star for completing the task. Keep up the good work.
                            </UnlockStarTxt>
                            <UnlockStarBox style={{ flexDirection: 'row', justifyContent: 'center', width: '100%' }}>
                                <UnlockStarPowerGradientButton
                                    textStyle={{ fontSize: unlockStarDims.width * 0.048 }}
                                    onUnlockPressStar={() => Share.share({ message: `I completed: ${tasks[selectedTaskIdx ?? 0]} And received a star!` })}
                                    width={unlockStarDims.width * 0.4}
                                    style={{ marginRight: unlockStarDims.width * 0.04 }}
                                    height={unlockStarDims.height * 0.05}
                                    text="Share"
                                />
                                <UnlockStarPowerGradientButton
                                    text="Back to home"
                                    onUnlockPressStar={() => {
                                        setIsTaskStarted(false);
                                        setIsTimerFinished(false);
                                        setIsTaskCompleted(false);
                                        setShowTasks(false);
                                        setSelectedTaskIdx(null);
                                    }}
                                    width={unlockStarDims.width * 0.4}
                                    height={unlockStarDims.height * 0.05}
                                    textStyle={{ fontSize: unlockStarDims.width * 0.04 }}
                                />
                            </UnlockStarBox>
                        </UnlockStarBox>
                    </UnlockStarBox>
                )}
                {/* Нижній бар (тільки для вибору зірки) */}
                {!showTasks && (
                    <UnlockStarBox style={{
                        marginTop: unlockStarDims.height * 0.01,
                        alignSelf: 'center',
                        alignItems: 'center',
                        borderRadius: unlockStarDims.width * 0.07,
                        borderWidth: 2,
                        borderColor: '#FFD700',
                        backgroundColor: 'rgba(0,0,0,0.97)',
                        paddingVertical: unlockStarDims.height * 0.02,
                        width: unlockStarDims.width * 0.92,
                    }}>
                        <UnlockStarTxt style={{
                            fontSize: unlockStarDims.width * 0.07,
                            textAlign: 'center',
                            fontWeight: 'bold',
                            color: '#FFD700',
                        }}>
                            Choose a task type:
                        </UnlockStarTxt>
                    </UnlockStarBox>
                )}

                {/* Stars vertical infinite pseudo-scroll */}
                {!showTasks && (
                    <UnlockStarBox style={{ width: '100%', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', height: unlockStarDims.height * 0.55, marginTop: unlockStarDims.height * 0.05 }}>
                        {/* Top star (previous) */}
                        <UnlockStarBox style={{ marginBottom: unlockStarDims.height * 0.04, alignItems: 'center', opacity: 0.6 }}>
                            <UnlockStarPress onPress={() => setSelectedIdx(getPrevIdx())}>
                                <UnlockStarBox style={{
                                    alignItems: 'center',
                                    height: unlockStarDims.width * 0.22,
                                    justifyContent: 'center',
                                    backgroundColor: '#111',
                                    borderRadius: unlockStarDims.width * 0.06,
                                    borderWidth: 1,
                                    borderColor: '#FFD700',
                                    width: unlockStarDims.width * 0.22,
                                }}>
                                    <UnlockStarImg
                                        source={starTypes[getPrevIdx()].image}
                                        style={{
                                            width: unlockStarDims.width * 0.16,
                                            height: unlockStarDims.width * 0.16,
                                            resizeMode: 'contain',
                                        }}
                                    />
                                </UnlockStarBox>
                            </UnlockStarPress>
                        </UnlockStarBox>
                        {/* Center (selected) star */}
                        <UnlockStarBox style={{ alignItems: 'center', position: 'relative' }}>
                            <UnlockStarPress>
                                <UnlockStarBox style={{
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    backgroundColor: '#111',
                                    borderRadius: unlockStarDims.width * 0.06,
                                    borderWidth: 2,
                                    borderColor: '#FFD700',
                                    width: unlockStarDims.width * 0.55,
                                    height: unlockStarDims.width * 0.55,
                                }}>
                                    <UnlockStarImg
                                        source={starTypes[selectedIdx].image}
                                        style={{
                                            resizeMode: 'contain',
                                            height: unlockStarDims.width * 0.35,
                                            width: unlockStarDims.width * 0.35,
                                        }}
                                    />
                                    {/* Info only for selected */}
                                    <UnlockStarPress
                                        onPress={() => setShowInfo(selectedIdx)}
                                        style={{ position: 'absolute', top: 8, right: 8, padding: 6 }}
                                    >
                                        <UnlockStarImg source={infoIcon} style={{ width: unlockStarDims.height * 0.03, height: unlockStarDims.height * 0.03 }} resizeMode='contain' />
                                    </UnlockStarPress>
                                </UnlockStarBox>
                            </UnlockStarPress>
                            {/* Info modal */}
                            {showInfo === selectedIdx && (
                                <UnlockStarBox style={{
                                    zIndex: 100,
                                    top: 0,
                                    width: '100%',
                                    position: 'absolute',
                                    height: '100%',
                                    backgroundColor: 'rgba(0,0,0,0.45)',
                                    justifyContent: 'center',
                                    alignItems: 'center',
                                }}>
                                    <UnlockStarBox style={{
                                        justifyContent: 'center',
                                        backgroundColor: 'rgba(0,0,0,0.97)',
                                        alignItems: 'center',
                                        borderWidth: 2,
                                        borderColor: '#FFD700',
                                        padding: 18,
                                        borderRadius: unlockStarDims.width * 0.06,
                                        zIndex: 101,
                                        height: unlockStarDims.height * 0.3,
                                        width: unlockStarDims.width * 0.7,
                                    }}>
                                        <UnlockStarPress
                                            onPress={() => setShowInfo(null)}
                                            style={{ position: 'absolute', top: 10, right: 10, zIndex: 102 }}
                                        >
                                            <UnlockStarImg source={closeIcon} style={{ width: unlockStarDims.height * 0.035, height: unlockStarDims.height * 0.035 }} resizeMode='contain' />
                                        </UnlockStarPress>
                                        <UnlockStarTxt style={{ color: '#fff', fontSize: unlockStarDims.width * 0.045, textAlign: 'center', marginTop: 18 }}>
                                            {starTypes[selectedIdx].description}
                                        </UnlockStarTxt>
                                    </UnlockStarBox>
                                </UnlockStarBox>
                            )}
                            {/* Choose button for selected */}
                            {showInfo === null && (
                                <UnlockStarPowerGradientButton
                                    textStyle={{ fontSize: unlockStarDims.width * 0.055 }}
                                    onUnlockPressStar={handleChoose}
                                    width={unlockStarDims.width * 0.6}
                                    style={{ marginTop: unlockStarDims.height * 0.018, alignSelf: 'center' }}
                                    height={unlockStarDims.height * 0.06}
                                    text="Choose"
                                />
                            )}
                        </UnlockStarBox>
                        {/* Bottom star (next) */}
                        <UnlockStarBox style={{ marginTop: unlockStarDims.height * 0.04, alignItems: 'center', opacity: 0.6 }}>
                            <UnlockStarPress onPress={() => setSelectedIdx(getNextIdx())}>
                                <UnlockStarBox style={{
                                    alignItems: 'center',
                                    height: unlockStarDims.width * 0.22,
                                    justifyContent: 'center',
                                    backgroundColor: '#111',
                                    borderRadius: unlockStarDims.width * 0.06,
                                    borderWidth: 1,
                                    borderColor: '#FFD700',
                                    width: unlockStarDims.width * 0.22,
                                }}>
                                    <UnlockStarImg
                                        source={starTypes[getNextIdx()].image}
                                        style={{
                                            width: unlockStarDims.width * 0.16,
                                            height: unlockStarDims.width * 0.16,
                                            resizeMode: 'contain',
                                        }}
                                    />
                                </UnlockStarBox>
                            </UnlockStarPress>
                        </UnlockStarBox>
                    </UnlockStarBox>
                )}
            </UnlockStarBox>
        </UnlockStarSafe>
    );
};

export default UnlockTheStarTasksPower;
