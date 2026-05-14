import React from 'react'
import { Stack } from 'expo-router'
import { StatusBar } from 'expo-status-bar'

import GuestOnly from '../../components/auth/GuestOnly'




const AuthLayout = () => {
  return (
    <GuestOnly>
    <StatusBar style='auto'/>
    <Stack screenOptions={{headerShown: false}}/>
    </GuestOnly>
  )
}

export default AuthLayout

