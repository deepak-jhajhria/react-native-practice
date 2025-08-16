import { Stack, useLocalSearchParams } from 'expo-router'
import React from 'react'
import { Text, View } from 'react-native'

export default function ItemsScreen() {
    const items = [
        { id: "1", value: "Deepak 1" },
        { id: "2", value: "Deepak 2" },
        { id: "3", value: "Deepak 3" },
    ]
    const params = useLocalSearchParams<{ id: string }>()
    const itemFind = items.find((p) => p.id === params.id)
    return (
        <View>
            <Stack.Screen options={{title:itemFind?.value}}/> 
            <Text>{itemFind ? itemFind.value : "Not Found"}</Text>
        </View>
    )
}