import { fonts as unlockFonts } from '../fonts';
import LinearGradient from 'react-native-linear-gradient';
import { Pressable, Text, StyleSheet, ViewStyle, TextStyle } from 'react-native';
import React from 'react';

interface UnlockStarPowerGradientButtonProps {
    style?: ViewStyle;
    onUnlockPressStar: () => void;
    width: number;
    textStyle?: TextStyle;
    height: number;
    text: string;
}

const UnlockStarPowerGradientButton: React.FC<UnlockStarPowerGradientButtonProps> = ({
    text,
    onUnlockPressStar,
    width,
    height,
    style,
    textStyle,
}) => {
    return (
        <Pressable onPress={onUnlockPressStar} style={style}>
            <LinearGradient
                colors={['#BB862A', '#C48E24', '#DBA414', '#F0B706', '#FEF387', '#F0B706', '#ECCB64', '#BB862A']}
                locations={[0, 0.05, 0.12, 0.17, 0.44, 0.73, 0.89, 1]}
                start={{ x: 0, y: 0.5 }}
                end={{ x: 1, y: 0.5 }}
                style={{
                    shadowOpacity: 0.25,
                    height,
                    borderRadius: width * 0.085,
                    alignItems: 'center',
                    shadowRadius: 4,
                    justifyContent: 'center',
                    width,
                    elevation: 5,
                    shadowColor: '#000',
                }}
            >
                <Text
                    style={[{
                        paddingHorizontal: width * 0.025,
                        color: 'black',
                        fontSize: width * 0.071,
                        fontFamily: unlockFonts.unlockTheStarPoweMontserBold,
                    }, textStyle]}
                    numberOfLines={1}
                    adjustsFontSizeToFit
                >
                    {text}
                </Text>
            </LinearGradient>
        </Pressable>
    );
};

export default UnlockStarPowerGradientButton;
