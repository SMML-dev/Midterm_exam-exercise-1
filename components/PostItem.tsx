// components/PostItem.tsx
import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';

const PostItem = ({ post }: any) => {
  return (
    <View style={styles.card}>
      {/* User info */}
      <View style={styles.userRow}>
        <Image source={post.user.avatar} style={styles.avatar} />
        <View>
          <Text style={styles.username}>{post.user.name}</Text>
          <Text style={styles.time}>{post.time}</Text>
        </View>
      </View>

      {/* Post text */}
      <Text style={styles.text}>{post.text}</Text>

      {/* Optional image */}
      {post.image && <Image source={post.image} style={styles.postImage} />}

      {/* Actions */}
      <View style={styles.actions}>
        <TouchableOpacity><Text style={styles.action}>👍 Like</Text></TouchableOpacity>
        <TouchableOpacity><Text style={styles.action}>💬 Comment</Text></TouchableOpacity>
        <TouchableOpacity><Text style={styles.action}>↗️ Share</Text></TouchableOpacity>
      </View>
    </View>
  );
};

export default PostItem;

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    padding: 12,
    marginBottom: 10,
    borderBottomWidth: 1,
    borderColor: '#eee',
  },
  userRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginRight: 10,
  },
  username: {
    fontWeight: 'bold',
    fontSize: 15,
  },
  time: {
    color: '#888',
    fontSize: 12,
  },
  text: {
    marginVertical: 8,
    fontSize: 14,
  },
  postImage: {
    width: '100%',
    height: 200,
    borderRadius: 10,
    marginVertical: 5,
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 8,
  },
  action: {
    color: '#007AFF',
    fontWeight: '600',
  },
});
