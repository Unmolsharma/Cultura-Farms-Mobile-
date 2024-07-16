import React, {ReactNode} from 'react';
import { SafeAreaView, StyleSheet, View } from 'react-native';


const StyledSignUpSafeView = ({ children }: {
    children: ReactNode;
}
    ) => {
    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.content}>{children}</View>
        </SafeAreaView>
    );
};


const styles = StyleSheet.create({
    container: {
        justifyContent: "center",
        alignItems: 'center',
        height: "100%",

    },

    content: {
        width: '75%',
    }
})

export default StyledSignUpSafeView;


