import React, { useState } from 'react';
import { StyleSheet, Text, View, TextInput, TouchableOpacity, ScrollView, SafeAreaView, StatusBar } from 'react-native';

// Simplified Navigation for MVP
export default function App() {
  const [currentScreen, setCurrentScreen] = useState('Search');
  
  // Search State
  const [origin, setOrigin] = useState('');
  const [destination, setDestination] = useState('');
  
  // Seat State
  const [selectedSeat, setSelectedSeat] = useState<string | null>(null);

  const renderSearchScreen = () => (
    <View style={styles.container}>
      <View style={styles.hero}>
        <Text style={styles.title}>FlixClone</Text>
        <Text style={styles.subtitle}>Book your next journey</Text>
      </View>
      
      <View style={styles.card}>
        <Text style={styles.label}>From</Text>
        <TextInput 
          style={styles.input} 
          placeholder="e.g. New York" 
          value={origin}
          onChangeText={setOrigin}
        />
        
        <Text style={styles.label}>To</Text>
        <TextInput 
          style={styles.input} 
          placeholder="e.g. Boston" 
          value={destination}
          onChangeText={setDestination}
        />
        
        <TouchableOpacity 
          style={styles.button}
          onPress={() => setCurrentScreen('Results')}
        >
          <Text style={styles.buttonText}>Search Buses</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  const renderResultsScreen = () => (
    <View style={styles.container}>
      <TouchableOpacity onPress={() => setCurrentScreen('Search')} style={styles.backButton}>
        <Text style={styles.backText}>← Back</Text>
      </TouchableOpacity>
      
      <Text style={styles.headerTitle}>Available Buses</Text>
      
      <TouchableOpacity 
        style={styles.resultCard}
        onPress={() => setCurrentScreen('SeatMap')}
      >
        <View style={styles.row}>
          <Text style={styles.time}>08:00 AM</Text>
          <Text style={styles.time}>12:30 PM</Text>
        </View>
        <Text style={styles.operator}>FlixClone Premium (Luxury)</Text>
        <View style={styles.row}>
          <Text style={styles.price}>$45.00</Text>
          <Text style={styles.seatsInfo}>12 seats left</Text>
        </View>
      </TouchableOpacity>
    </View>
  );

  const renderSeatMapScreen = () => {
    // Generate simple 2x2 grid
    const rows = 10;
    const letters = ['A', 'B', 'C', 'D'];
    const booked = ['1A', '3C'];
    
    return (
      <View style={styles.container}>
        <TouchableOpacity onPress={() => setCurrentScreen('Results')} style={styles.backButton}>
          <Text style={styles.backText}>← Back</Text>
        </TouchableOpacity>
        
        <Text style={styles.headerTitle}>Select a Seat</Text>
        
        <ScrollView contentContainerStyle={styles.seatMapContainer}>
          {Array.from({ length: rows }).map((_, rIndex) => (
            <View key={rIndex} style={styles.seatRow}>
              {letters.map((letter, cIndex) => {
                const seatId = `${rIndex + 1}${letter}`;
                const isBooked = booked.includes(seatId);
                const isSelected = selectedSeat === seatId;
                const isAisle = cIndex === 2;
                
                return (
                  <React.Fragment key={seatId}>
                    {isAisle && <View style={styles.aisle} />}
                    <TouchableOpacity
                      disabled={isBooked}
                      onPress={() => setSelectedSeat(seatId)}
                      style={[
                        styles.seat,
                        isBooked && styles.seatBooked,
                        isSelected && styles.seatSelected
                      ]}
                    >
                      <Text style={[
                        styles.seatText,
                        isBooked && styles.seatTextBooked,
                        isSelected && styles.seatTextSelected
                      ]}>{seatId}</Text>
                    </TouchableOpacity>
                  </React.Fragment>
                );
              })}
            </View>
          ))}
        </ScrollView>
        
        {selectedSeat && (
          <View style={styles.footerBar}>
            <Text style={styles.footerText}>Seat {selectedSeat} - $45.00</Text>
            <TouchableOpacity 
              style={styles.checkoutBtn}
              onPress={() => alert('Proceeding to Flutterwave checkout...')}
            >
              <Text style={styles.buttonText}>Pay Now</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>
    );
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#F8F9FA' }}>
      <StatusBar barStyle="dark-content" />
      {currentScreen === 'Search' && renderSearchScreen()}
      {currentScreen === 'Results' && renderResultsScreen()}
      {currentScreen === 'SeatMap' && renderSeatMapScreen()}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#F8F9FA',
  },
  hero: {
    alignItems: 'center',
    marginVertical: 40,
  },
  title: {
    fontSize: 32,
    fontWeight: '800',
    color: '#FF5E3A',
  },
  subtitle: {
    fontSize: 16,
    color: '#6C757D',
    marginTop: 5,
  },
  card: {
    backgroundColor: '#FFF',
    borderRadius: 16,
    padding: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 5,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 8,
    color: '#212529',
  },
  input: {
    borderWidth: 1,
    borderColor: '#E9ECEF',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    marginBottom: 20,
  },
  button: {
    backgroundColor: '#FF5E3A',
    borderRadius: 8,
    padding: 16,
    alignItems: 'center',
    marginTop: 10,
  },
  buttonText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: '700',
  },
  backButton: {
    marginBottom: 20,
  },
  backText: {
    color: '#FF5E3A',
    fontSize: 16,
    fontWeight: '600',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: '700',
    marginBottom: 20,
  },
  resultCard: {
    backgroundColor: '#FFF',
    borderRadius: 12,
    padding: 20,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#E9ECEF',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  time: {
    fontSize: 18,
    fontWeight: '700',
  },
  operator: {
    color: '#6C757D',
    marginBottom: 15,
  },
  price: {
    fontSize: 20,
    fontWeight: '800',
    color: '#FF5E3A',
  },
  seatsInfo: {
    color: '#6C757D',
  },
  seatMapContainer: {
    alignItems: 'center',
    paddingBottom: 100,
  },
  seatRow: {
    flexDirection: 'row',
    marginBottom: 15,
  },
  seat: {
    width: 45,
    height: 45,
    backgroundColor: '#FFF',
    borderWidth: 1,
    borderColor: '#dee2e6',
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 5,
  },
  seatBooked: {
    backgroundColor: '#e9ecef',
    borderColor: '#e9ecef',
  },
  seatSelected: {
    backgroundColor: '#FF5E3A',
    borderColor: '#FF5E3A',
  },
  seatText: {
    fontWeight: '600',
    color: '#212529',
  },
  seatTextBooked: {
    color: '#adb5bd',
  },
  seatTextSelected: {
    color: '#FFF',
  },
  aisle: {
    width: 20,
  },
  footerBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: '#FFF',
    padding: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderTopWidth: 1,
    borderColor: '#E9ECEF',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 10,
  },
  footerText: {
    fontSize: 18,
    fontWeight: '700',
  },
  checkoutBtn: {
    backgroundColor: '#FF5E3A',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
  }
});
