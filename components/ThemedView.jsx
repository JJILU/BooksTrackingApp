import {StyleSheet,View, useColorScheme } from 'react-native'
import { Colors } from "../constants/Colors"
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import React from 'react'

const ThemedView = ({style, safe = false, ...props}) => {
  const colorScheme = useColorScheme()
  console.log(`theme: ${colorScheme}`)
  const theme = Colors[colorScheme] ?? Colors.light




  if (!safe) return (
    <View style={[{backgroundColor: theme.background}, style, styles.container]}
    {...props}
    />
  )
  
  const insets = useSafeAreaInsets()
  // console.log("themeed")
  // console.log(insets)  
  return (
    <View style={[{backgroundColor: theme.background, paddingTop: insets.top, paddingBottom: insets.bottom}, style, styles.container]}
    {...props}
    />
  )
}

export default ThemedView


const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center"
  }
})


