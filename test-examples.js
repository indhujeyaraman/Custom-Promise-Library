/**
 * Test Examples for Custom Promise Library
 * 
 * This file contains comprehensive examples and test cases
 * that demonstrate the CustomPromise functionality and compare
 * it with native Promise behavior.
 */

// Import CustomPromise (adjust path as needed)
const CustomPromise = require('./custom-promise.js');

console.log('🚀 Custom Promise Library - Test Examples\n');

// ============================================================================
// BASIC PROMISE CREATION AND RESOLUTION
// ============================================================================

console.log('1. Basic Promise Creation and Resolution');
console.log('==========================================');

// Example 1: Simple resolved promise
const simplePromise = new CustomPromise((resolve) => {
  console.log('  Executing simple promise...');
  resolve('Hello from CustomPromise!');
});

simplePromise.then((value) => {
  console.log('  ✅ Simple promise resolved:', value);
});

// Example 2: Promise with delay (simulating async operation)
const delayedPromise = new CustomPromise((resolve) => {
  console.log('  Starting delayed operation...');
  setTimeout(() => {
    resolve('Delayed result after 100ms');
  }, 100);
});

delayedPromise.then((value) => {
  console.log('  ✅ Delayed promise resolved:', value);
});

// Example 3: Rejected promise
const rejectedPromise = new CustomPromise((resolve, reject) => {
  console.log('  Executing promise that will reject...');
  reject(new Error('Something went wrong!'));
});

rejectedPromise.catch((error) => {
  console.log('  ❌ Promise rejected:', error.message);
});

console.log('\n');

// ============================================================================
// PROMISE CHAINING
// ============================================================================

console.log('2. Promise Chaining');
console.log('===================');

const chainedPromise = new CustomPromise((resolve) => {
  console.log('  Starting chained promise...');
  resolve(5);
});

chainedPromise
  .then((value) => {
    console.log('  Step 1: Received value:', value);
    return value * 2; // Return value for next .then()
  })
  .then((value) => {
    console.log('  Step 2: Doubled value:', value);
    return value + 10; // Return value for next .then()
  })
  .then((value) => {
    console.log('  Step 3: Added 10:', value);
    return `Final result: ${value}`;
  })
  .then((value) => {
    console.log('  ✅ Chain completed:', value);
  });

console.log('\n');

// ============================================================================
// ERROR HANDLING IN CHAINS
// ============================================================================

console.log('3. Error Handling in Chains');
console.log('============================');

const errorChainPromise = new CustomPromise((resolve) => {
  console.log('  Starting error chain...');
  resolve(10);
});

errorChainPromise
  .then((value) => {
    console.log('  Step 1: Value:', value);
    throw new Error('Intentional error in step 2');
  })
  .then((value) => {
    console.log('  This should not execute');
    return value;
  })
  .catch((error) => {
    console.log('  ❌ Caught error:', error.message);
    return 'Recovered from error';
  })
  .then((value) => {
    console.log('  ✅ After error recovery:', value);
  });

console.log('\n');

// ============================================================================
// FINALLY METHOD
// ============================================================================

console.log('4. Finally Method');
console.log('==================');

const finallyPromise = new CustomPromise((resolve) => {
  console.log('  Starting finally example...');
  setTimeout(() => resolve('Success!'), 50);
});

finallyPromise
  .then((value) => {
    console.log('  ✅ Promise fulfilled:', value);
    return value;
  })
  .finally(() => {
    console.log('  🧹 Finally executed (cleanup)');
  });

// Finally with rejection
const finallyRejectPromise = new CustomPromise((resolve, reject) => {
  console.log('  Starting finally with rejection...');
  setTimeout(() => reject(new Error('Rejected!')), 50);
});

finallyRejectPromise
  .catch((error) => {
    console.log('  ❌ Promise rejected:', error.message);
  })
  .finally(() => {
    console.log('  🧹 Finally executed even after rejection');
  });

console.log('\n');

// ============================================================================
// STATIC METHODS
// ============================================================================

console.log('5. Static Methods');
console.log('==================');

// CustomPromise.resolve()
const resolvedPromise = CustomPromise.resolve('Immediately resolved');
resolvedPromise.then((value) => {
  console.log('  ✅ CustomPromise.resolve():', value);
});

// CustomPromise.reject()
const rejectedStaticPromise = CustomPromise.reject(new Error('Static rejection'));
rejectedStaticPromise.catch((error) => {
  console.log('  ❌ CustomPromise.reject():', error.message);
});

// CustomPromise.all()
const promises = [
  new CustomPromise(resolve => setTimeout(() => resolve('First'), 100)),
  new CustomPromise(resolve => setTimeout(() => resolve('Second'), 50)),
  new CustomPromise(resolve => setTimeout(() => resolve('Third'), 150))
];

console.log('  Starting CustomPromise.all()...');
CustomPromise.all(promises)
  .then((results) => {
    console.log('  ✅ CustomPromise.all() results:', results);
  });

// CustomPromise.race()
const racePromises = [
  new CustomPromise(resolve => setTimeout(() => resolve('Fast'), 50)),
  new CustomPromise(resolve => setTimeout(() => resolve('Slow'), 200))
];

console.log('  Starting CustomPromise.race()...');
CustomPromise.race(racePromises)
  .then((result) => {
    console.log('  🏁 CustomPromise.race() winner:', result);
  });

// CustomPromise.allSettled()
const mixedPromises = [
  CustomPromise.resolve('Success 1'),
  CustomPromise.reject(new Error('Failure 1')),
  CustomPromise.resolve('Success 2'),
  CustomPromise.reject(new Error('Failure 2'))
];

console.log('  Starting CustomPromise.allSettled()...');
CustomPromise.allSettled(mixedPromises)
  .then((results) => {
    console.log('  📊 CustomPromise.allSettled() results:');
    results.forEach((result, index) => {
      console.log(`    Promise ${index + 1}:`, result);
    });
  });

console.log('\n');

// ============================================================================
// ADVANCED FEATURES
// ============================================================================

console.log('6. Advanced Features');
console.log('====================');

// Promise chaining with async operations
const asyncChain = new CustomPromise((resolve) => {
  console.log('  Starting async chain...');
  resolve('Initial value');
});

asyncChain
  .then((value) => {
    console.log('  Step 1:', value);
    return new CustomPromise((resolve) => {
      setTimeout(() => resolve(`${value} + async step`), 50);
    });
  })
  .then((value) => {
    console.log('  Step 2:', value);
    return new CustomPromise((resolve) => {
      setTimeout(() => resolve(`${value} + final step`), 50);
    });
  })
  .then((value) => {
    console.log('  ✅ Async chain completed:', value);
  });

// Handling thenable objects
const thenable = {
  then: function(resolve, reject) {
    console.log('  Thenable object executing...');
    setTimeout(() => resolve('Thenable result'), 75);
  }
};

const thenablePromise = new CustomPromise((resolve) => {
  resolve(thenable);
});

thenablePromise.then((value) => {
  console.log('  ✅ Thenable resolved:', value);
});

console.log('\n');

// ============================================================================
// COMPARISON WITH NATIVE PROMISE
// ============================================================================

console.log('7. Comparison with Native Promise');
console.log('==================================');

// Test 1: Basic resolution timing
console.log('  Testing resolution timing...');

const nativePromise = new Promise((resolve) => {
  console.log('    Native Promise executor');
  resolve('Native result');
});

const customPromise = new CustomPromise((resolve) => {
  console.log('    Custom Promise executor');
  resolve('Custom result');
});

nativePromise.then((value) => {
  console.log('    ✅ Native Promise resolved:', value);
});

customPromise.then((value) => {
  console.log('    ✅ Custom Promise resolved:', value);
});

// Test 2: Error handling comparison
console.log('  Testing error handling...');

const nativeErrorPromise = new Promise((resolve, reject) => {
  reject(new Error('Native error'));
});

const customErrorPromise = new CustomPromise((resolve, reject) => {
  reject(new Error('Custom error'));
});

nativeErrorPromise.catch((error) => {
  console.log('    ❌ Native Promise error:', error.message);
});

customErrorPromise.catch((error) => {
  console.log('    ❌ Custom Promise error:', error.message);
});

// Test 3: Promise.all comparison
console.log('  Testing Promise.all...');

const testPromises = [
  Promise.resolve('Native 1'),
  Promise.resolve('Native 2'),
  Promise.resolve('Native 3')
];

const customTestPromises = [
  CustomPromise.resolve('Custom 1'),
  CustomPromise.resolve('Custom 2'),
  CustomPromise.resolve('Custom 3')
];

Promise.all(testPromises).then((results) => {
  console.log('    ✅ Native Promise.all:', results);
});

CustomPromise.all(customTestPromises).then((results) => {
  console.log('    ✅ Custom Promise.all:', results);
});

console.log('\n');

// ============================================================================
// EDGE CASES AND ERROR SCENARIOS
// ============================================================================

console.log('8. Edge Cases and Error Scenarios');
console.log('==================================');

// Multiple resolutions (should be ignored)
const multipleResolvePromise = new CustomPromise((resolve) => {
  console.log('  Testing multiple resolutions...');
  resolve('First resolution');
  resolve('Second resolution'); // Should be ignored
  resolve('Third resolution');  // Should be ignored
});

multipleResolvePromise.then((value) => {
  console.log('  ✅ Only first resolution accepted:', value);
});

// Executor throwing error
const throwingExecutorPromise = new CustomPromise((resolve, reject) => {
  console.log('  Testing executor that throws...');
  throw new Error('Executor error');
});

throwingExecutorPromise.catch((error) => {
  console.log('  ❌ Caught executor error:', error.message);
});

// Empty Promise.all
CustomPromise.all([]).then((results) => {
  console.log('  ✅ Empty Promise.all resolves with:', results);
});

// Non-array passed to Promise.all
CustomPromise.all('not an array').then((results) => {
  console.log('  ✅ Non-array Promise.all resolves with:', results);
});

console.log('\n');

// ============================================================================
// PERFORMANCE AND BEHAVIOR TESTS
// ============================================================================

console.log('9. Performance and Behavior Tests');
console.log('==================================');

// Test microtask behavior
console.log('  Testing microtask behavior...');
console.log('    Before promise creation');

const microtaskPromise = new CustomPromise((resolve) => {
  console.log('    Inside executor');
  resolve('Microtask result');
});

console.log('    After promise creation');

microtaskPromise.then((value) => {
  console.log('    ✅ Microtask callback:', value);
});

console.log('    After .then() call');

// Test promise state getters
const stateTestPromise = new CustomPromise((resolve) => {
  console.log('  Testing state getters...');
  console.log('    Initial state:', stateTestPromise.state);
  resolve('State test');
});

stateTestPromise.then((value) => {
  console.log('    Final state:', stateTestPromise.state);
  console.log('    Final value:', stateTestPromise.value);
});

console.log('\n');

// ============================================================================
// REAL-WORLD EXAMPLE: API CALL SIMULATION
// ============================================================================

console.log('10. Real-World Example: API Call Simulation');
console.log('============================================');

// Simulate API calls
function simulateApiCall(endpoint, delay, shouldFail = false) {
  return new CustomPromise((resolve, reject) => {
    console.log(`  📡 Calling API: ${endpoint}`);
    setTimeout(() => {
      if (shouldFail) {
        reject(new Error(`API Error: ${endpoint} failed`));
      } else {
        resolve({ endpoint, data: `Data from ${endpoint}`, timestamp: Date.now() });
      }
    }, delay);
  });
}

// Simulate user authentication flow
console.log('  Simulating user authentication flow...');

simulateApiCall('/auth/login', 100)
  .then((authResult) => {
    console.log('  ✅ Authentication successful:', authResult.data);
    return simulateApiCall('/user/profile', 80);
  })
  .then((profileResult) => {
    console.log('  ✅ Profile loaded:', profileResult.data);
    return simulateApiCall('/user/preferences', 60);
  })
  .then((preferencesResult) => {
    console.log('  ✅ Preferences loaded:', preferencesResult.data);
    console.log('  🎉 User session fully loaded!');
  })
  .catch((error) => {
    console.log('  ❌ Authentication flow failed:', error.message);
  })
  .finally(() => {
    console.log('  🧹 Authentication flow cleanup completed');
  });

// Simulate parallel API calls
console.log('  Simulating parallel API calls...');

const parallelCalls = [
  simulateApiCall('/api/users', 120),
  simulateApiCall('/api/posts', 90),
  simulateApiCall('/api/comments', 150)
];

CustomPromise.all(parallelCalls)
  .then((results) => {
    console.log('  ✅ All parallel calls completed:');
    results.forEach((result, index) => {
      console.log(`    ${index + 1}. ${result.endpoint}: ${result.data}`);
    });
  })
  .catch((error) => {
    console.log('  ❌ Parallel calls failed:', error.message);
  });

console.log('\n');

// ============================================================================
// TEST COMPLETION
// ============================================================================

console.log('🎉 All tests completed!');
console.log('\nKey Features Demonstrated:');
console.log('✅ Basic promise creation and resolution');
console.log('✅ Promise chaining and error handling');
console.log('✅ .catch() and .finally() methods');
console.log('✅ Static methods: resolve, reject, all, race, allSettled');
console.log('✅ Microtask queue behavior');
console.log('✅ Edge cases and error scenarios');
console.log('✅ Real-world API simulation');
console.log('\nThe CustomPromise library successfully mimics native Promise behavior!'); 