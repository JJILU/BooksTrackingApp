import { StyleSheet, Text, View,Image,Pressable } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import React from 'react'
import { Link } from 'expo-router'
import { useColorScheme } from 'react-native'
import {Colors} from "../constants/Colors"



import ThemedView from '../components/ThemedView'
import Spacer from '../components/Spacer'
import ThemedImage from '../components/ThemedImage'

const Home = () => {
  const colorScheme = useColorScheme();
  const theme = Colors[colorScheme] ?? Colors.light;


  return (
    <ThemedView safe={true}>
      <Spacer/>
      <ThemedImage/>
      
      <Spacer height={50} />
      <Link href="/login" >Login</Link>
       <Spacer height={50} />
      <Link href="/profile" >Profile</Link>

      
    </ThemedView>
  )
}

export default Home

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#e0dfe8",
    flex:1,
    justifyContent: "center", 
    alignItems: "center",
    // flexDirection: "row",
    gap: 20
  },
  text: {
   color: "#45aabb"
  },
  btn: {
    width: "50%",
    padding: 20,
    alignSelf: "center"
  }
})

