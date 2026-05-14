import { Stack} from 'expo-router'
import { SafeAreaProvider } from 'react-native-safe-area-context'
import { UserProvider } from '../contexts/UserContext'


import React from 'react'
import { StatusBar } from 'expo-status-bar'

const RootLayout = () => {
  return (
   <>
   <StatusBar style='auto'/>
    <UserProvider>
      <SafeAreaProvider>
        <Stack screenOptions={{headerShown: false}}/>
      </SafeAreaProvider>
    </UserProvider>  
   </>
  )
}

export default RootLayout

