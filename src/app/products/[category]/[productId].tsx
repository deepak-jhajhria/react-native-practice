import { useLocalSearchParams } from 'expo-router';
import React from 'react';
import { Text, View } from 'react-native';

export default function ProductScreen() {
    const params = useLocalSearchParams();
    return (
        <View>
            <Text>{JSON.stringify(params,null,'')}</Text>
        </View>
    )
}