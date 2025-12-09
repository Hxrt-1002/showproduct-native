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

      {/* Item 3 */}
      <View style={styles.productCard}>
        <View style={styles.imageBox}>
          <Text style={styles.imagePlaceholder}></Text>
        </View>
        <Text style={styles.productName}>AirPods Pro</Text>
        <Text style={styles.productPrice}>8,990 ฿</Text>
        <Text style={styles.productDescripition}>ANC Headphones</Text>
      </View>

      {/* Item 4 */}
      <View style={styles.productCard}>
        <View style={styles.imageBox}>
          <Text style={styles.imagePlaceholder}></Text>
        </View>
        <Text style={styles.productName}>Apple Watch Series 9</Text>
        <Text style={styles.productPrice}>13,900 ฿</Text>
        <Text style={styles.productDescripition}>Intelligent Clock</Text>
      </View>

      {/* Item 5 */}
      <View style={styles.productCard}>
        <View style={styles.imageBox}>
          <Text style={styles.imagePlaceholder}></Text>
        </View>
        <Text style={styles.productName}>Canon EOS R5</Text>
        <Text style={styles.productPrice}>129,900 ฿</Text>
        <Text style={styles.productDescripition}>Mirrorless Camera Full Frame</Text>
      </View>

      {/* Item 6 */}
      <View style={styles.productCard}>
        <View style={styles.imageBox}>
          <Text style={styles.imagePlaceholder}></Text>
        </View>
        <Text style={styles.productName}>PlayStation 5</Text>
        <Text style={styles.productPrice}>17,990 ฿</Text>
        <Text style={styles.productDescripition}>A New Game Console</Text>
      </View>

      {/* Item 7 */}
      <View style={styles.productCard}>
        <View style={styles.imageBox}>
          <Text style={styles.imagePlaceholder}></Text>
        </View>
        <Text style={styles.productName}>Samsung QLED TV 65"</Text>
        <Text style={styles.productPrice}>45,990 ฿</Text>
        <Text style={styles.productDescripition}>TV 4K HDR</Text>
      </View>

      {/* Item 8 */}
      <View style={styles.productCard}>
        <View style={styles.imageBox}>
          <Text style={styles.imagePlaceholder}></Text>
        </View>
        <Text style={styles.productName}>Logitech MX Master 3S</Text>
        <Text style={styles.productPrice}>3,490 ฿</Text>
        <Text style={styles.productDescripition}>Premium Wireless Mouse</Text>
      </View>

      {/* Item 9 */}
      <View style={styles.productCard}>
        <View style={styles.imageBox}>
          <Text style={styles.imagePlaceholder}></Text>
        </View>
        <Text style={styles.productName}>Keychron K8 Pro</Text>
        <Text style={styles.productPrice}>4,290 ฿</Text>
        <Text style={styles.productDescripition}>Mechanical Keyboard</Text>
      </View>

      {/* Item 10 */}
      <View style={styles.productCard}>
        <View style={styles.imageBox}>
          <Text style={styles.imagePlaceholder}></Text>
        </View>
        <Text style={styles.productName}>Anker PowerBank 20000mAh</Text>
        <Text style={styles.productPrice}>1,890 ฿</Text>
        <Text style={styles.productDescripition}>PowerBank Portable</Text>
      </View>

      {/* Item 11 */}
      <View style={styles.productCard}>
        <View style={styles.imageBox}>
          <Text style={styles.imagePlaceholder}></Text>
        </View>
        <Text style={styles.productName}>PEak Design Backpack</Text>
        <Text style={styles.productPrice}>8,990 ฿</Text>
        <Text style={styles.productDescripition}>Backpack For Photographers</Text>
      </View>

      {/* Item 12 */}
      <View style={styles.productCard}>
        <View style={styles.imageBox}>
          <Text style={styles.imagePlaceholder}></Text>
        </View>
        <Text style={styles.productName}>Dell UltraSharp Monitor 27"</Text>
        <Text style={styles.productPrice}>15,990 ฿</Text>
        <Text style={styles.productDescripition}>Monitor 4K IPS</Text>
      </View>

      {/* Item 13 */}
      <View style={styles.productCard}>
        <View style={styles.imageBox}>
          <Text style={styles.imagePlaceholder}></Text>
        </View>
        <Text style={styles.productName}>Blue Yeti Microphone</Text>
        <Text style={styles.productPrice}>4,590 ฿</Text>
        <Text style={styles.productDescripition}>High Quality USB Microphone</Text>
      </View>

      {/* Item 14 */}
      <View style={styles.productCard}>
        <View style={styles.imageBox}>
          <Text style={styles.imagePlaceholder}></Text>
        </View>
        <Text style={styles.productName}>JBL Flip 6</Text>
        <Text style={styles.productPrice}>3,990 ฿</Text>
        <Text style={styles.productDescripition}>Waterproof Bluetooth Speaker </Text>
      </View>

      {/* Item 15 */}
      <View style={styles.productCard}>
        <View style={styles.imageBox}>
          <Text style={styles.imagePlaceholder}></Text>
        </View>
        <Text style={styles.productName}>Philips Hue Bulb</Text>
        <Text style={styles.productPrice}>1,290 ฿</Text>
        <Text style={styles.productDescripition}>Intelligent RGB Bulb</Text>
      </View>

      {/* Item 16 */}
      <View style={styles.productCard}>
        <View style={styles.imageBox}>
          <Text style={styles.imagePlaceholder}></Text>
        </View>
        <Text style={styles.productName}>Nike Air Zoom Pegasus</Text>
        <Text style={styles.productPrice}>4,500 ฿</Text>
        <Text style={styles.productDescripition}>Running Shoes</Text>
      </View>

      {/* Item 17 */}
      <View style={styles.productCard}>
        <View style={styles.imageBox}>
          <Text style={styles.imagePlaceholder}></Text>
        </View>
        <Text style={styles.productName}>Kindle Paperwhite</Text>
        <Text style={styles.productPrice}>4,900 ฿</Text>
        <Text style={styles.productDescripition}>E-book Reader</Text>
      </View>

      {/* Item 18 */}
      <View style={styles.productCard}>
        <View style={styles.imageBox}>
          <Text style={styles.imagePlaceholder}></Text>
        </View>
        <Text style={styles.productName}>Nespresso Machine</Text>
        <Text style={styles.productPrice}>6,900 ฿</Text>
        <Text style={styles.productDescripition}>Capsule Coffee Machine</Text>
      </View>

      {/* Item 19 */}
      <View style={styles.productCard}>
        <View style={styles.imageBox}>
          <Text style={styles.imagePlaceholder}></Text>
        </View>
        <Text style={styles.productName}>Samsonite Luggage</Text>
        <Text style={styles.productPrice}>8,500 ฿</Text>
        <Text style={styles.productDescripition}>Luggage 28 Inch.</Text>
      </View>

      {/* Item 20 */}
      <View style={styles.productCard}>
        <View style={styles.imageBox}>
          <Text style={styles.imagePlaceholder}></Text>
        </View>
        <Text style={styles.productName}>Dyson Air Purifier</Text>
        <Text style={styles.productPrice}>19,900 ฿</Text>
        <Text style={styles.productDescripition}>Purifier Machine</Text>
      </View>

      {/* footer */}
      <View style={styles.footer}>
        <Text style={styles.footerText}>Thank you for choosing to purchase products with us.</Text>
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
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },

  imagePlaceholder: {

    fontSize: 60,
  },

  productName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333333',
    marginBottom: 5,
  },

  productPrice: {
    fontSize: 18,
    fontWeight: '600',
    color: '#4CAF50',
    marginBottom: 5,
  },

  productDescripition: {
    fontSize: 14,
    color: '#666666',
  },

  footer: {
    backgroundColor: '#333333',
    padding: 20,
    alignItems: 'center',
    marginTop: 10,
  },

  footerText: {
    fontSize: 14,
    color: '#ffffff'
  },
})