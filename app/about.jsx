import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { Link } from 'expo-router'
import { useSafeAreaInsets } from 'react-native-safe-area-context'



const About = () => {
  const insets = useSafeAreaInsets();
  return (
    <View style={[
      {
        paddingTop: insets.top,
        paddingBottom: insets.bottom,
      },
      styles.container
    ]}>
      <Text>About Us</Text>
      <Link href="/">Home</Link>
    </View>
  )
}

export default About

const styles = StyleSheet.create({
  container:{
    backgroundColor: "#e0dfe8",
    flex:1,
    justifyContent: "center", 
    alignItems: "center",
  }
})