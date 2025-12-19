/**
 * Модульні тести для API (Unit Tests)
 * Симуляція тестування за принципом AAA (Arrange-Act-Assert)
 */

class APITestSuite {
    constructor() {
        this.tests = [];
        this.passed = 0;
        this.failed = 0;
    }

    // Симуляція тесту
    async test(name, testFn) {
        try {
            await testFn();
            this.tests.push({ name, status: 'PASSED' });
            this.passed++;
            console.log(`✅ ${name}`);
        } catch (error) {
            this.tests.push({ name, status: 'FAILED', error: error.message });
            this.failed++;
            console.error(`❌ ${name}: ${error.message}`);
        }
    }

    // Assert методи
    assert(condition, message) {
        if (!condition) {
            throw new Error(message || 'Assertion failed');
        }
    }

    assertEquals(actual, expected, message) {
        if (actual !== expected) {
            throw new Error(message || `Expected ${expected}, but got ${actual}`);
        }
    }

    assertTrue(condition, message) {
        this.assert(condition, message || 'Expected true');
    }

    assertFalse(condition, message) {
        this.assert(!condition, message || 'Expected false');
    }

    assertNotNull(value, message) {
        this.assert(value !== null && value !== undefined, message || 'Value is null');
    }

    // Звіт
    getReport() {
        return {
            total: this.tests.length,
            passed: this.passed,
            failed: this.failed,
            tests: this.tests
        };
    }
}

// Тести для Horses API
async function runHorseTests() {
    const suite = new APITestSuite();
    
    // Test 1: Create Horse
    await suite.test('Create Horse - Success', async () => {
        // Arrange
        const horseData = {
            name: 'Test Horse',
            breed: 'Test Breed',
            age: 5,
            status: 'available'
        };
        
        // Act
        const response = await api.createHorse(horseData);
        
        // Assert
        suite.assertNotNull(response, 'Response should not be null');
        suite.assertTrue(response.success, 'Response should be successful');
        suite.assertNotNull(response.data, 'Response should contain data');
        suite.assertEquals(response.data.name, horseData.name, 'Horse name should match');
    });
    
    // Test 2: Get All Horses
    await suite.test('Get All Horses - Success', async () => {
        // Arrange & Act
        const response = await api.getHorses();
        
        // Assert
        suite.assertNotNull(response, 'Response should not be null');
        suite.assertTrue(response.success, 'Response should be successful');
        suite.assertTrue(Array.isArray(response.data), 'Data should be an array');
    });
    
    // Test 3: Get Horse by ID
    await suite.test('Get Horse by ID - Success', async () => {
        // Arrange
        const horsesResponse = await api.getHorses();
        if (horsesResponse.success && horsesResponse.data.length > 0) {
            const horseId = horsesResponse.data[0].id;
            
            // Act
            const response = await api.getHorse(horseId);
            
            // Assert
            suite.assertNotNull(response, 'Response should not be null');
            suite.assertTrue(response.success, 'Response should be successful');
            suite.assertEquals(response.data.id, horseId, 'Horse ID should match');
        }
    });
    
    // Test 4: Update Horse
    await suite.test('Update Horse - Success', async () => {
        // Arrange
        const horsesResponse = await api.getHorses();
        if (horsesResponse.success && horsesResponse.data.length > 0) {
            const horseId = horsesResponse.data[0].id;
            const updateData = { status: 'booked' };
            
            // Act
            const response = await api.updateHorse(horseId, updateData);
            
            // Assert
            suite.assertNotNull(response, 'Response should not be null');
            suite.assertTrue(response.success, 'Response should be successful');
            suite.assertEquals(response.data.status, 'booked', 'Status should be updated');
        }
    });
    
    // Test 5: Delete Horse
    await suite.test('Delete Horse - Success', async () => {
        // Arrange
        const horseData = {
            name: 'Temp Horse',
            breed: 'Temp Breed',
            age: 3,
            status: 'available'
        };
        const createResponse = await api.createHorse(horseData);
        const horseId = createResponse.data.id;
        
        // Act
        const deleteResponse = await api.deleteHorse(horseId);
        
        // Assert
        suite.assertNotNull(deleteResponse, 'Response should not be null');
        suite.assertTrue(deleteResponse.success, 'Response should be successful');
        
        // Verify deletion
        const getResponse = await api.getHorse(horseId);
        suite.assertFalse(getResponse.success, 'Horse should not exist after deletion');
    });
    
    // Test 6: Get Non-existent Horse
    await suite.test('Get Horse by ID - Not Found', async () => {
        // Arrange
        const nonExistentId = 999999;
        
        // Act
        const response = await api.getHorse(nonExistentId);
        
        // Assert
        suite.assertNotNull(response, 'Response should not be null');
        suite.assertFalse(response.success, 'Response should indicate failure');
    });
    
    return suite.getReport();
}

// Тести для Bookings API
async function runBookingTests() {
    const suite = new APITestSuite();
    
    // Test 1: Create Booking
    await suite.test('Create Booking - Success', async () => {
        // Arrange
        const horsesResponse = await api.getHorses();
        if (horsesResponse.success && horsesResponse.data.length > 0) {
            const bookingData = {
                client: 'Test Client',
                horseId: horsesResponse.data[0].id,
                service: 'Horseback Riding',
                date: '2024-12-25',
                time: '10:00 AM',
                status: 'pending'
            };
            
            // Act
            const response = await api.createBooking(bookingData);
            
            // Assert
            suite.assertNotNull(response, 'Response should not be null');
            suite.assertTrue(response.success, 'Response should be successful');
            suite.assertEquals(response.data.client, bookingData.client, 'Client name should match');
        }
    });
    
    // Test 2: Get All Bookings
    await suite.test('Get All Bookings - Success', async () => {
        // Arrange & Act
        const response = await api.getBookings();
        
        // Assert
        suite.assertNotNull(response, 'Response should not be null');
        suite.assertTrue(response.success, 'Response should be successful');
        suite.assertTrue(Array.isArray(response.data), 'Data should be an array');
    });
    
    // Test 3: Update Booking Status
    await suite.test('Update Booking Status - Success', async () => {
        // Arrange
        const bookingsResponse = await api.getBookings();
        if (bookingsResponse.success && bookingsResponse.data.length > 0) {
            const bookingId = bookingsResponse.data[0].id;
            const updateData = { status: 'confirmed' };
            
            // Act
            const response = await api.updateBooking(bookingId, updateData);
            
            // Assert
            suite.assertNotNull(response, 'Response should not be null');
            suite.assertTrue(response.success, 'Response should be successful');
            suite.assertEquals(response.data.status, 'confirmed', 'Status should be updated');
        }
    });
    
    return suite.getReport();
}

// Тести для Statistics API
async function runStatsTests() {
    const suite = new APITestSuite();
    
    await suite.test('Get Statistics - Success', async () => {
        // Arrange & Act
        const response = await api.getStats();
        
        // Assert
        suite.assertNotNull(response, 'Response should not be null');
        suite.assertTrue(response.success, 'Response should be successful');
        suite.assertNotNull(response.data, 'Response should contain data');
        suite.assertTrue(typeof response.data.totalHorses === 'number', 'totalHorses should be a number');
        suite.assertTrue(typeof response.data.todayBookings === 'number', 'todayBookings should be a number');
    });
    
    return suite.getReport();
}

// Запуск всіх тестів
async function runAllTests() {
    console.log('='.repeat(60));
    console.log('  МОДУЛЬНЕ ТЕСТУВАННЯ API');
    console.log('='.repeat(60));
    console.log();
    
    console.log('Тестування Horses API:');
    console.log('-'.repeat(60));
    const horsesReport = await runHorseTests();
    console.log();
    
    console.log('Тестування Bookings API:');
    console.log('-'.repeat(60));
    const bookingsReport = await runBookingTests();
    console.log();
    
    console.log('Тестування Statistics API:');
    console.log('-'.repeat(60));
    const statsReport = await runStatsTests();
    console.log();
    
    // Загальний звіт
    const totalTests = horsesReport.total + bookingsReport.total + statsReport.total;
    const totalPassed = horsesReport.passed + bookingsReport.passed + statsReport.passed;
    const totalFailed = horsesReport.failed + bookingsReport.failed + statsReport.failed;
    
    console.log('='.repeat(60));
    console.log('  ЗВІТ ПРО ТЕСТУВАННЯ');
    console.log('='.repeat(60));
    console.log(`Всього тестів: ${totalTests}`);
    console.log(`Пройдено: ${totalPassed} ✅`);
    console.log(`Провалено: ${totalFailed} ${totalFailed > 0 ? '❌' : ''}`);
    console.log(`Покриття: ${((totalPassed / totalTests) * 100).toFixed(1)}%`);
    console.log('='.repeat(60));
    
    return {
        total: totalTests,
        passed: totalPassed,
        failed: totalFailed,
        coverage: (totalPassed / totalTests) * 100
    };
}

// Експорт для використання
if (typeof window !== 'undefined') {
    window.runAllTests = runAllTests;
    window.APITestSuite = APITestSuite;
}

// Автоматичний запуск при завантаженні (якщо потрібно)
// document.addEventListener('DOMContentLoaded', () => {
//     runAllTests();
// });

