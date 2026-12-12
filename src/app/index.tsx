import { useState } from 'react'
import { ScrollView } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { Button, H1, Paragraph, Text, YStack } from 'tamagui'

export default function HomeScreen() {
  const [count, setCount] = useState(0)

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
        <YStack
          backgroundColor="background"
          style={{
            alignSelf: 'center',
            flex: 1,
            gap: 20,
            justifyContent: 'center',
            maxWidth: 640,
            padding: 20,
            width: '100%',
          }}
        >
          <YStack gap={8}>
            <Text color="color-10" fontWeight="600">
              EXPO + TAMAGUI
            </Text>
            <H1>Start building.</H1>
            <Paragraph color="color-10">
              A clean Expo Router and Tamagui starter for your next app.
            </Paragraph>
          </YStack>

          <YStack style={{ gap: 12, padding: 16 }}>
            <Text fontWeight="600">You are ready to customize</Text>
            <Paragraph color="color-10">
              Edit src/app/index.tsx to get started. Your routes live in src/app,
              and your shared design system is configured in tamagui.config.ts.
            </Paragraph>
            <Button onPress={() => setCount((value) => value + 1)}>
              Tap count: {count}
            </Button>
          </YStack>
        </YStack>
      </ScrollView>
    </SafeAreaView>
  )
}
