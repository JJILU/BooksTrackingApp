import { ActivityIndicator,useColorScheme } from 'react-native'
import {Colors} from "../constants/Colors"

import React from 'react'

// themed components
import ThemedView from "./ThemedView"

const ThemedLoader = () => {
  const colorScheme = useColorScheme()
  const theme = Colors[colorScheme] ?? Colors.light

  return (
    <ThemedView>
      <ActivityIndicator size="large" color={theme.text}/>
    </ThemedView>
  )
}

export default ThemedLoader

