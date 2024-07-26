import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, ScrollView, FlatList, Alert, SafeAreaView } from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import { addNote } from '@/components/UserContext';
import { useAuth } from '@/components/AuthContext';



export default function App() {
    const [title, setTitle] = useState('');
    const [crop, setCrop] = useState('');
    const [date, setDate] = useState(new Date());
    const [content, setContent] = useState('');
    const { authState } = useAuth();

    const handleSaveNote = async () => {
            addNote(
                crop,
                title,
                date,
                authState?.token || "",
                content
            );
            setTitle('');
            setCrop('');
            setDate(new Date());
            setContent('');
    };

    return (
        <SafeAreaView style={styles.safeArea}>
            <ScrollView contentContainerStyle={styles.container}>
                <Text style={styles.header}>Farmers Notebook</Text>
                <View style={styles.form}>
                    <Text style={styles.label}>Title:</Text>
                    <TextInput
                        style={styles.input}
                        value={title}
                        onChangeText={setTitle}
                        placeholder="Title"
                    />
                    <Text style={styles.label}>Crop:</Text>
                    <TextInput
                        style={styles.input}
                        value={crop}
                        onChangeText={setCrop}
                        placeholder="Crop"
                    />
                    <Text style={styles.label}>Date:</Text>
                    <DateTimePicker
                        value={date}
                        mode="date"
                        display="default"
                        onChange={(event, selectedDate) => setDate(selectedDate || date)}
                    />
                    <Text style={styles.label}>Note:</Text>
                    <TextInput
                        style={[styles.input, styles.textArea]}
                        value={content}
                        onChangeText={setContent}
                        placeholder="Note"
                        multiline
                    />
                    <View style={styles.buttonContainer}>
                        <Button title="Save Note" onPress={handleSaveNote} color="#28a745" />
                    </View>
                </View>
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
    },
    container: {
        flexGrow: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
    },
    header: {
        fontSize: 24,
        textAlign: 'center',
        marginBottom: 20,
    },
    form: {
        width: '100%',
        maxWidth: 400,
    },
    label: {
        marginBottom: 5,
    },
    input: {
        borderWidth: 1,
        borderColor: '#ddd',
        borderRadius: 8,
        padding: 10,
        marginBottom: 10,
        width: '100%',
    },
    textArea: {
        height: 100,
    },
    buttonContainer: {
        marginTop: 10,
        borderRadius: 8,
        overflow: 'hidden',
    },
});
