import { View, Text, Image, TouchableOpacity } from "react-native"
import { FontAwesome6 } from "@expo/vector-icons"
import { useState } from "react"

type PostProps = {
    username : string,
    caption : string,
    image? : string,
    pf: string
}

export default function Post({username, caption, image, pf
  
}:PostProps){

    const [like, setLike] = useState(0)

  return(
    <View style={{backgroundColor:"lightblue", padding:15, borderRadius:10, gap: 10}}>
        <View style={{ flexDirection: "row", alignItems: 'center', gap: 10}}>
          <Image source={{ uri: pf }} style={{width: 40, height: 40, borderRadius: 50}}/>
          <Text style={{ fontSize: 24, fontWeight: "700"}}>{username}</Text>
        </View>

        <Text>{caption}</Text>

      {image && (
         <Image source={{uri: image}} style={{width: 340, height:200, borderRadius:10}} />
      )}

      <View style={{ flexDirection: 'row', gap:15}}>
        <Text style={{ color: "Black"}}>
            <FontAwesome6
              name="heart"
              size={20}
              color="Black"
              onPress={() => setLike(like + 1)}
            />
            {like}
        </Text>

        <Text>
            <FontAwesome6 name="comment" size={20} color="black"/>
        </Text>

        <Text>
            <FontAwesome6 name="paper-plane" size={20} color="black"/>
        </Text>
      </View>
    </View>
  )
}

