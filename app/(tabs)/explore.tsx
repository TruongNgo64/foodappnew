import { useContext } from "react";
import { Image, Pressable, StyleSheet, Text, View } from "react-native";
import { AppContext } from "../../context/AppContext";

export default function Explore(){

  const { logout } = useContext(AppContext);

  return(
    <View style={styles.container}>

      <Text style={styles.title}>Profile</Text>

      <View style={styles.card}>

        <Image
          source={{uri:"https://picsum.photos/300"}}
          style={styles.avatar}
        />

        <Text style={styles.name}>Truong Ngo</Text>
        <Text style={styles.email}>truong@gmail.com</Text>

      </View>

      <Pressable style={styles.logoutBtn} onPress={logout}>
        <Text style={styles.logoutText}>Sign Out</Text>
      </Pressable>

    </View>
  );
}

const styles = StyleSheet.create({

  container:{
    flex:1,
    backgroundColor:"#f2f2f2",
    padding:20
  },

  title:{
    fontSize:28,
    fontWeight:"bold",
    marginBottom:20
  },

  card:{
    backgroundColor:"white",
    padding:20,
    borderRadius:15,
    alignItems:"center",
    marginBottom:20
  },

  avatar:{
    width:100,
    height:100,
    borderRadius:50,
    marginBottom:10
  },

  name:{
    fontSize:18,
    fontWeight:"bold"
  },

  email:{
    color:"gray",
    marginBottom:10
  },

  logoutBtn:{
    backgroundColor:"#ff9800",
    padding:15,
    borderRadius:10
  },

  logoutText:{
    color:"white",
    textAlign:"center",
    fontWeight:"bold"
  }

});