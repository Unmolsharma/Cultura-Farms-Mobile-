import { Text, View, StyleSheet, Image, Button, Dimensions, StatusBar, Touchable, TouchableOpacity} from "react-native";
import { useState } from "react";

import StyledNavHeader from "../Styled/StyledNavHeader";
import StyledTabContainer from "../Styled/StyledTabContainer";
import { SafeAreaView } from "react-native-safe-area-context";
import { DummyNotes } from "./DummyNotes";
import StyledDropdown from "../Styled/StyledDropdown";
import StyledButton from "../Styled/StyledButton";
import { Link, router } from "expo-router";
import { darkGray, lightGray, lightGreen, lilac } from "@/constants/Colors";
import { MaterialCommunityIcons, MaterialIcons } from "@expo/vector-icons";

const notesPerPage = 5
export default function Home() {
    let [notes, setNotes] = useState(DummyNotes);
    let [page, setPage] = useState(0);

    function deleteNote(){
        console.log("Delete Note")
    }

    function changePage(value: number){
        if (value < 0 || value*notesPerPage > notes.length){
            return;
        }
        setPage(value);
    }

    function openNote(data:any){
        router.setParams(data);
        router.push("/Note")

    }

    function Note(props: any){
        // router.setParams({title: props.title, content: props.content, date: props.date});
        return(
            <View>
                <View style={styles.noteContainer}>
                    {/* <TouchableOpacity style={styles.noteTitle} onPress={()=>openNote({title: props.title, content: props.content, date: props.date})}>
                        <Text style={styles.noteTitle}>{props.title}</Text>
                    </TouchableOpacity> */}
                    <Link href={{pathname:"/Note", params:{title: props.title, content: props.content, date: props.date}}} style={styles.noteTitle}>
                        <Text style={styles.noteTitle}>{props.title}</Text>
                    </Link>
                    <Text style={styles.noteText}>Crop</Text>
                    <Text style={styles.noteText}>{new Date(props.date).toLocaleDateString()}</Text>
                    <TouchableOpacity onPress={()=>{deleteNote();}} style={styles.noteIcon}>
                        <MaterialCommunityIcons name="trash-can" style={styles.noteIcon} size={24}color="black" />
                    </TouchableOpacity>
                </View>
                <View style={styles.noteUnderline}/>

            </View>
        )
    }
  return (
    <SafeAreaView>
        <StyledTabContainer>
            <View style={styles.container}>
                {/* Header Section */}
                <View>
                    <StyledNavHeader title="Notes" />
                    <View style={styles.headerContainer}>
                        <Text style={styles.headerText}>All Notes</Text>
                        <View style={styles.sortbySection}>
                            {/* <Text style={styles.sortbyText}>Sort by:</Text>
                            <StyledDropdown onValueChange={(value)=>{console.log(value)}}items={[{label: 'Newest', value:'newest'},{label:'Title', value:'title'}]}/> */}
                        </View>
                    </View>
                    {/* Map notes based on page */}
                    <View style={styles.noteSection}>
                        <View style={styles.noteContainer}>
                            <Text style={styles.noteSectionText}>Note Name</Text>
                            <Text style={styles.noteSectionText}>Crop</Text>
                            <Text style={styles.noteSectionText}>Date Written</Text>
                            <Text style={styles.noteSectionText}>Status</Text>
                        </View>
                    </View>
                    <View style={styles.noteSection}>
                        {notes.slice(page*5, page*5+5).map((note, index)=>(
                            <Note key={index} title={note.title} content={note.content} date={note.date}/>
                        ))}
                    </View>
                </View>
                <View>
                    <View style={styles.bottomSection}>
                        <Text style={styles.bottomLeftText}>Showing {page*notesPerPage+1}-{page*notesPerPage+notesPerPage} of {notes.length} notes</Text>
                        <View style={styles.bottomRightContainer}>
                            <StyledButton title="Previous" onPress={()=>{changePage(page-1)}}/>
                            <StyledButton title="Next" onPress={()=>{changePage(page+1)}}/>
                        </View>
                    </View>
                    <View style={{ }}>
                        <StyledButton title="Add Note"  onPress={() => router.push('/AddNote')}/>
                    </View>
                </View>
            </View> 

        </StyledTabContainer>


    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  topMargin:{
    marginTop: 50,
  },
  container: {
    flex: 1,
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
    
    width: "100%",
    height: Dimensions.get("window").height + (StatusBar.currentHeight==undefined? 200: StatusBar.currentHeight)-175,
    
    // backgroundColor: "black",
  },
    headerContainer: {
        display: "flex",
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        // height: "100%",
        // padding: 20,
        paddingHorizontal: 20,
    },
    headerText:{
        fontSize: 24,
        fontWeight: "bold",
        marginBottom: 15,
    },
    sortbySection:{
        display: "flex",
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
    },
    sortbyText:{
        fontSize: 16,
        marginRight: 10,
    },
    noteSection:{
        display: "flex",
        flexDirection: "column",
        
        marginHorizontal: 20,
        overflow: "hidden",
    },
    noteSectionText:{
        flex: 1,
        color: darkGray,
        fontSize: 14,
        // backgroundColor: lightGray,
        marginHorizontal: 5,
        textAlign: "center",
        marginBottom: 10,
        marginTop: 5,
    },
    noteContainer:{
        // flex: 2,
        height: 50,
        display: "flex",
        flexDirection: "row",
        justifyContent: "space-between",
        // width: "100%",
        // backgroundColor: lilac,
        overflow: "hidden",
    },
    noteTitle:{
        flex: 1,
        color: lightGreen,
        fontSize: 14,
        // backgroundColor: lightGray,
        marginHorizontal: 5,
        textAlign: "center",
    },
    noteText:{
        flex: 1,
        fontSize: 16,
        textAlign: "center",
        marginHorizontal: 5,
    },
    noteIcon:{
        flex: 1,
        fontSize: 22,
        textAlign: "center",
        marginHorizontal: 5,
    },
    noteUnderline:{
        backgroundColor: lightGray,
        // width: "100%",
        // marginHorizontal: 20,
        height: 1,
        marginBottom: 30,
    },
    // Bottom section selection
    bottomSection:{
        display: "flex",
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        paddingHorizontal: 20,
        // marginBottom: 20,
    },
    bottomLeftText:{
        fontSize: 14,
        color: darkGray,
    },
    bottomRightContainer:{
        display: "flex",
        flexDirection: "row",
        
    },
    bottomRightButton:{
        backgroundColor: lightGray,
        padding: 10,
        borderRadius: 5,
    },
    bottomRightText:{
        fontSize: 16,
        color: darkGray,
    },
});