import React from 'react';
import { View, FlatList, StyleSheet } from 'react-native';
import PostItem from './PostItem';

import Avatar1 from '../assets/images/Avatar1.jpg';
import Avatar2 from '../assets/images/Avatar2.jpg';
import Post1 from '../assets/images/Post1.jpg';
import Post2 from '../assets/images/Post2.jpg';

const posts = [
  {
    id: '1',
    user: { name: 'Emma', avatar: Avatar1 },
    time: '2h ago',
    text: 'Woman with sun glasses!',
    image: Post1,
  },
  {
    id: '2',
    user: { name: 'The Skipper', avatar: Avatar2 },
    time: '4h ago',
    text: 'American football player picture !',
    image: Post2,
  },
];

const FacebookFeed = () => {
  return (
    <View style={styles.container}>
      <FlatList
        data={posts}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <PostItem post={item} />}
      />
    </View>
  );
};

export default FacebookFeed;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
});
