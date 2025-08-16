import { Link, useLocalSearchParams } from 'expo-router'
import React from 'react'
import { Button, Text, View } from 'react-native'

export default function SecondScreen() {
    const param = useLocalSearchParams<{ name: string }>()
    return (
        <View>
            <Text>Second Screen</Text>
            {param.name ? (
                <Text>Hello {param.name}</Text>
            ) : null}
            <Link href="/third" push asChild>
                <Button title="Push to third"></Button>
            </Link>
        </View>
    )
}