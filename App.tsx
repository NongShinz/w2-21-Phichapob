import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, FlatList } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Post from './components/Post';
import PostData from './Post-deta.json';
import {FontAwesome6 } from '@expo/vector-icons'

export default function App() {
  return (
    <SafeAreaView style={{paddingHorizontal:20,gap:10, backgroundColor:"white"}}>

      <View style={{backgroundColor:"lightblue", width: 375, height: 60, alignItems:'center', flexDirection:'row', borderRadius:10}}>
        <FontAwesome6 name="bars" size={20} color="black" marginLeft="15"/>
        <Text style={{fontWeight:700,fontSize:30, marginLeft:15}}>Instagram</Text>
      </View>

      <FlatList
          data={PostData}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({item}) => 
          <Post username={item.username} 
                caption={item.caption} 
                image={item.image} 
                pf={item.pf}
              />}
      
        contentContainerStyle={{gap: 10}}
      />

    </SafeAreaView>
  );
}
