import { Link } from 'expo-router'
import React from 'react'
import { Button, Text, View } from 'react-native'

export default function ThirdScreen() {
    return (
        <View>
            <Text>Third Screen</Text>
            <Link href="/" push asChild>
                <Button title="Push to /"></Button>
            </Link>
            <Link href="/" dismissTo asChild>
                <Button title="dismissTo to /"></Button>
            </Link>
            <Link href="/second" replace asChild>
                <Button title="replace to second"></Button>
            </Link>
        </View>
    )
}