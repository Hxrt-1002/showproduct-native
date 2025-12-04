import { ScrollView, StyleSheet, Text, View } from 'react-native'
import React from 'react'

export default function App() {
  return (
    <ScrollView>
      {/* header */}
      <View style={styles.header}>
        <Text style={styles.headerText}>Online Shop</Text>
        <Text style={styles.subHeaderText}>Recommend Product 20 piece</Text>
      </View>
      
      {/* Item 1 */}
      <View style={styles.productCard}>
        <View style={styles.imageBox}>
          <Text style={styles.imagePlaceholder}></Text>
        </View>
        <Text style={styles.productName}>iPhone 15 pro</Text>
        <Text style={styles.productPrice}>39,990 ฿</Text>
        <Text style={styles.productDescripition}>A new Smartphone</Text>
      </View>

      {/* Item 2 */}
      <View style={styles.productCard}>
        <View style={styles.imageBox}>
          <Text style={styles.imagePlaceholder}></Text>
        </View>
        <Text style={styles.productName}>Macbook Air M2</Text>
        <Text style={styles.productPrice}>42,900 ฿</Text>
        <Text style={styles.productDescripition}>Slim & Powerful Notebook</Text>
      </View>

      {/* Item 2 */}
      <View style={styles.productCard}>
        <View style={styles.imageBox}>
          <Text style={styles.imagePlaceholder}></Text>
        </View>
        <Text style={styles.productName}>Macbook Air M2</Text>
        <Text style={styles.productPrice}>42,900 ฿</Text>
        <Text style={styles.productDescripition}>Slim & Powerful Notebook</Text>
      </View>

    </ScrollView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    backgroundColor: '#4CAF50',
    padding: 20,
    alignItems: 'center',
    marginBottom: 10,
  },
  headerText: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#ffffff'
  },
  subHeaderText: {
    fontSize: 16,
    color: '#ffffff',
    marginTop: 5,
  },
  productCard: {
    backgroundColor: '#ffffff',
    margin: 10,
    padding: 15,
    borderRadius: 10,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },

  imageBox: {
    width: '100%',
    height: 150,
    backgroundColor: '#e0e0e0',
    borderRadius: 8,
    just
  }
})