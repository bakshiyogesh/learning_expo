import { useState } from 'react';
import { Button, Image, View, StyleSheet,TouchableOpacity, Text } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { MaterialIcons, FontAwesome, Ionicons } from '@expo/vector-icons';

export default function ImagePickerTest() {
  const [image, setImage] = useState<string | null>(null);

  const pickImage = async () => {
    // No permissions request is necessary for launching the image library
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images', 'videos'],
      allowsEditing: true,
      aspect: [4, 3],
      quality: 1,
    });

    console.log(result);

    if (!result.canceled) {
      setImage(result.assets[0].uri);
    }
  };

  const onRemove=async()=>{
    setImage(null);
  }

  return (
    <View style={styles.container}>
      {image ? (
        <>
          <Image source={{ uri: image }} style={styles.image} />
          <TouchableOpacity style={styles.crossContainer} onPress={onRemove}>
            <Ionicons name="close-circle" size={24} color="red" />
          </TouchableOpacity>
          <Text>Tab Two</Text>
        </>
      ) : (
        <MaterialIcons
          name="add"
          size={24}
          color="black"
          onPress={pickImage}
          style={styles.iconButton}
        />
      )}
    </View>
  );
}

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     flexDirection: 'column',
//     alignItems: 'center',
//     justifyContent: 'center',
//     position: 'relative',
//   },
//   image: {
//     //   position:"relative",
//     width: 200,
//     height: 200,
//     borderRadius: 10,
//     // clipPath: 'circle(50%)',
//     objectFit:"cover",
//     clip:"circle(50%)"
//   },
//   iconButton: {
//     marginHorizontal: 10,
    
//   },
//   crossContainer: {
//     position: 'absolute',
//     top: -10,
//     right: -10,
//     backgroundColor: 'white',
//     borderRadius: 12,
//     padding: 2,
//   },
// });

const styles = StyleSheet.create({
  container: {
    position: 'relative',
    width: 250,
    height: 250,
    justifyContent: 'center',
    alignItems: 'center',
    // borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    overflow: 'visible',
  },
  image: {
    width: '100%',
    height: '100%',
    borderRadius: 8,
  },
  crossContainer: {
    position: 'absolute',
    top: -10,
    right: -8,
    // backgroundColor: 'rgba(255, 255, 255, 0.8)',
    borderRadius: 12,
  },
  iconButton: {
    padding: 8,
    borderWidth:1,
    borderColor:"#ccc",
    borderRadius: 10,
  },
});