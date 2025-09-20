import { View, Text, TextInput, Button } from 'react-native';
import React, { useState } from 'react';
import { useNavigation } from '@react-navigation/native';
import axiosInstance from '../tanstack/axiosinstance';
import { ApiKeys } from '../tanstack/Apikeys';
import { useMutation, useQueryClient } from '@tanstack/react-query';
type TodoProps = {
  onSuccess?: () => void;
};
const Todo = ({ onSuccess }: TodoProps) => {
  const [title, setTitle] = useState<string>('');
  const [desc, setDesc] = useState<string>('');
  const navigation = useNavigation();

  const addTodoHandler = async (payload: any) => {
    const res = await axiosInstance.post(ApiKeys.todos, payload);
    return res.data;
  };

  const queryClient = useQueryClient();
  const todoMutation = useMutation<Todo>({
    mutationKey: [ApiKeys.todos, 'add'],
    mutationFn: addTodoHandler,
    onSuccess: data => {
      console.log(data),
        //   queryClient.invalidateQueries([ApiKeys.todos, 'fetch']);

        queryClient.setQueryData<TodoListAPIResponse>(
          [ApiKeys.todos, 'fetch'],
          old => {
            console.log('Old data>>>', old);
            console.log('new data>>>', data);

            return old ? [data, ...old] : [data];
          },
        );
      onSuccess && onSuccess();
      // navigation.navigate("Home")
    },
    onError: error => {
      console.log(error);
    },
  });

  const todoHandler = () => {
    const payload = {
      title: title,
      description: desc,
      completed: false,
    };
    todoMutation.mutate(payload);
    // console.log(payload)
  };

  return (
    <View style={{ flex: 1, padding: 20 }}>
      <Text>Todo</Text>
      <View style={{ height: 20 }} />
      <TextInput
        placeholder="Title"
        onChangeText={text => setTitle(text)}
        value={title}
        placeholderTextColor={'green'}
        style={{
          backgroundColor: '#e7e7e7ff',
          paddingHorizontal: 20,
        }}
      />
      <View style={{ height: 20 }} />

      <TextInput
        placeholder="Description"
        onChangeText={text => setDesc(text)}
        value={desc}
        placeholderTextColor={'green'}
        style={{
          backgroundColor: '#e7e7e7ff',
          paddingHorizontal: 20,
        }}
      />
      <View style={{ height: 20 }} />

      <Button onPress={todoHandler} title="Add todo" />
    </View>
  );
};

export default Todo;
