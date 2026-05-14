import { StyleSheet, TextInput,useColorScheme } from 'react-native'
import { Colors } from "../constants/Colors"

import React from 'react'

const ThemedTextInput = ({style, ...props}) => {
  const colorScheme = useColorScheme()
  const theme = Colors[colorScheme] ?? Colors.light

  return (
    <TextInput 
    style={
      [
        
        {
          backgroundColor: theme.uiBackground,
          color: theme.text,
          borderRadius: 6,
        },
        style
      ]} 
      {...props} />
  )
}

export default ThemedTextInput

const styles = StyleSheet.create({})