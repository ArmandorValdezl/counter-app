import { View, Text, Pressable, StyleSheet } from 'react-native'


interface Props {
    label: string;
    position?: 'left' | 'right';

    //methods
    onPress?: () => void;
    onLongPress?: () => void;
}

export default function FAB({ 
  label, 
  position = 'right', 
  onPress, 
  onLongPress }: Props) {

  return (
      <Pressable style={({ pressed }) => [styles.floatingButton, 
        position === 'right' ? styles.positionRight : styles.positionLeft, pressed ? { opacity: 0.7 } : {opacity: 1},
      ]} 
            onPress={ onPress }
            onLongPress={ onLongPress }>
              <Text style={{ color: 'white', fontSize: 18, fontWeight: 'bold' }}>{label}</Text>
            </Pressable>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },

     floatingButton: {
      position: 'absolute',
      bottom: 60,
      
      backgroundColor: 'blue',
      padding: 20,
      borderRadius: 15,
      shadowColor: 'black',
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.3,
      shadowRadius: 4,
      elevation: 3,
     },

     positionRight: {
      right: 20,
     },

     positionLeft: {
      left: 20,
     },
});
