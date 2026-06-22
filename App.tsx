//React Native-First Project Photo List App

import React, { useState, useEffect } from "react";

import {
  View,
  Text,
  Image,
  FlatList,
  StyleSheet
}

from "react-native";
import axios from "axios";

function App() {
  const [photos, setPhotos] = useState([]);

  const getPhotos = async () => {
    try {
      const response = await axios.get(
        "https://jsonplaceholder.typicode.com/photos"
      );

      setPhotos(response.data.slice(0,10));
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getPhotos();
  }, []);
  useEffect(()=>{
    getPhotos();
  },[]);

  const renderPhoto = ({ item }) => {
    return (
      <View style={styles.card}>
        <Image
          source={{ uri: item.url}}
          style={styles.image}
        />
  
        <Text style={styles.title}>
          {item.title}
        </Text>
      </View>
    );
  };

  return (
    <FlatList
      data={photos}
      renderItem={renderPhoto}
      keyExtractor={(item) => item.id.toString()}
    />
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    padding: 10,
    margin: 8,
    backgroundColor: "#eeeeee",
    borderRadius: 8,
    alignItems: "center"
  },

  image: {
    width: 70,
    height: 70,
    marginRight: 10
  },

  title: {
    flex: 1,
    fontSize: 14
  }
});

export default App;  