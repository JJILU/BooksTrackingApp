import { Client, Account, ID, Models } from 'react-native-appwrite';


export const client = new Client();
client
  .setEndpoint('https://fra.cloud.appwrite.io/v1')
  .setProject('6a04560e003280cacf6a')   // Your Project ID
  .setPlatform('com.walusiku.books');     

export const account = new Account(client);    