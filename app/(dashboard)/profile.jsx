import { StyleSheet, Text, View, Alert} from 'react-native'
import React from 'react'

// hooks
import { useUser} from "../../hooks/useUser"

// themed components
import ThemedView from '../../components/ThemedView'
import ThemedText from '../../components/ThemedText'
import ThemedButton from '../../components/ThemedButton'
import Spacer from "../../components/Spacer"

const Profile = () => {
  const { authChecked,user,logout} = useUser()

  const logoutUser = async () => {
    try {
      await logout()
      Alert.alert(
        "Logout Success",
        "User Logged successfully"
      );
    } catch (error) {
      Alert.alert(
        "Logout Failed",
        "User Logged failed"
      );
    }

  }

  return (
    <ThemedView safe={true}>
      <Spacer/>
      <ThemedText>Profile</ThemedText>
      <Spacer/>
      {authChecked && user && <Text>{user.email}</Text>}
      {authChecked && !user && <Text>Not Logged in</Text>}
      <ThemedButton onPress={logoutUser}>
        <Text style={{color: "#f2f2f2"}}>Logout</Text>
      </ThemedButton>
    </ThemedView>
  )
}

export default Profile

const styles = StyleSheet.create({})