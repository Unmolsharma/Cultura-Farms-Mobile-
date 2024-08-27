import React, { useState } from 'react';
import { API_URL } from '@/components/AuthContext';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView, SafeAreaView, Image } from 'react-native';
import StyledNavHeader from "@/components/Styled/StyledNavHeader"; 
import * as Colors from '../../constants/Colors'
import axios from 'axios'; 

const Aigron = () => {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([]);

  const handleSendMessage = async () => {
    if (input.trim() === '') return;

    const newMessages = [...messages, { role: 'user', content: input }];
    setMessages(newMessages);
    setInput('');

    try {
      const response = await axios.post(`${API_URL}/chat/chat`, { message: input });
      const botMessage = response.data.reply;

      setMessages([...newMessages, { role: 'bot', content: botMessage }]);
    } catch (error) {
      console.error('Failed to send message:', error);
      setMessages([...newMessages, { role: 'bot', content: 'Sorry, there was an issue connecting to the server.' }]);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView}>
        <View style={styles.header}>
          <Image
            source={require('../../assets/images/home-logo.png')}
            style={styles.image}
          />
        </View>
        <StyledNavHeader title="Ai-Gronomist" />
        <ScrollView style={styles.chatContainer}>
          {messages.map((msg, index) => (
            <View key={index} style={msg.role === 'user' ? styles.userMessage : styles.botMessage}>
              <Text style={msg.role === 'user' ? styles.userMessageText : styles.botMessageText}>
                {msg.content}
              </Text>
            </View>
          ))}
        </ScrollView>
      </ScrollView>
      <View style={styles.inputContainer}>
        <TextInput
          style={styles.textInput}
          value={input}
          onChangeText={setInput}
          placeholder="Type your message..."
        />
        <TouchableOpacity onPress={handleSendMessage} style={styles.sendButton}>
          <Text style={styles.sendButtonText}>Send</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  scrollView: {
    flex: 1,
  },
  header: {
    display: 'flex',
    alignItems: 'center',
    padding: 10,
    backgroundColor: '#f9f9f9',
  },
  image: {
    width: 100,
    height: 30,
  },
  chatContainer: {
    flex: 1,
    padding: 10,
    backgroundColor: 'white',
  },
  userMessage: {
    alignSelf: 'flex-end',
    backgroundColor: Colors.paleGreen,  
    borderRadius: 10,
    padding: 10,
    marginVertical: 5,
    maxWidth: '70%',
  },
  botMessage: {
    alignSelf: 'flex-start',
    backgroundColor: Colors.lightGreen,  
    borderRadius: 10,
    padding: 10,
    marginVertical: 5,
    maxWidth: '70%',
  },
  messageText: {
    fontSize: 16,
    fontFamily: 'System',
  },
  userMessageText: {
    color: '#000000',
  },
  botMessageText: {
    color: '#ffffff',
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 10,
    backgroundColor: '#ffffff',
    borderTopWidth: 1,
    borderTopColor: '#ddd',
  },
  textInput: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 20,
    paddingHorizontal: 10,
    paddingVertical: 10,
    marginRight: 10,
    fontFamily: 'System',
  },
  sendButton: {
    backgroundColor: '#4f6d59',  
    borderRadius: 20,
    paddingHorizontal: 15,
    paddingVertical: 10,
  },
  sendButtonText: {
    color: '#ffffff',
    fontWeight: 'bold',
    fontFamily: 'System',
  },
});

export default Aigron;