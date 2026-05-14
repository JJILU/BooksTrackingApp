import { Image, useColorScheme } from 'react-native'
import React from 'react'

import DarkLogo from "../assets/img/logo_dark.png"
import LightLogo from "../assets/img/logo_light.png"

const ThemedImage = () => {
  const colorScheme = useColorScheme();


  const Logo = colorScheme == "dark" ? DarkLogo : LightLogo

  return (
    <Image
     source={Logo}
    />
  )
}

export default ThemedImage

