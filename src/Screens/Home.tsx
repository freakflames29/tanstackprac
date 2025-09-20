import { View, Text, FlatList, Button, Modal } from 'react-native';
import React, { useState } from 'react';
import axiosInstance from '../tanstack/axiosinstance';
import { ApiKeys } from '../tanstack/Apikeys';
import { useQuery } from '@tanstack/react-query';
import NetworkLogger from 'react-native-network-logger';
import { useNavigation } from '@react-navigation/native';
import Todo from './Todo';

const Home = () => {
  const navigation = useNavigation();
  const [openModa,setOpenModal]=useState(false)
  const tododfetchHandler = async () => {
    const res = await axiosInstance.get(ApiKeys.todos);
    return res.data;
  };

  const todoQuery = useQuery<TodoListAPIResponse>({
    queryKey: [ApiKeys.todos, 'fetch'],
    queryFn: tododfetchHandler,
  });

  if (todoQuery.isSuccess && todoQuery.data) {
    console.log(todoQuery.data);
  }
  if (todoQuery.isError) {
    console.log(todoQuery.error);
  }

  return (
    <View style={{ flex: 1, padding: 20 }}>
      <Modal visible={openModa} transparent={false} animationType="slide" onRequestClose={() => setOpenModal(false)}>
        <Todo onSuccess={() => setOpenModal(false)} />
      </Modal>
      <Text>Home</Text>
      <Text>{todoQuery.isLoading ? 'Loading...' : ''}</Text>

      <FlatList
        data={todoQuery.data}
        renderItem={({ item }) => <Text> 👩‍💻 {item.title}</Text>}
        keyExtractor={item => item.id.toString()}
      />

      <Button onPress={() => setOpenModal(true)} title="Add todos" />
      {/* <NetworkLogger/> */}
    </View>
  );
};

export default Home;
