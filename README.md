# Custom Promise Library

A complete, educational implementation of JavaScript Promises from scratch using ES6+ features. This library demonstrates core Promise concepts including state management, microtask queues, chaining behavior, and error handling.

## 🎯 Educational Purpose

This library is designed to help developers understand:
- How Promises work internally
- State management and transitions
- Microtask queue behavior
- Promise chaining mechanics
- Error handling patterns
- Static Promise methods

## ✨ Features

### Core Promise Methods
- **Constructor**: Create promises with executor functions
- **`.then()`**: Handle fulfillment and rejection with chaining support
- **`.catch()`**: Handle rejections (shorthand for `.then(null, onRejected)`)
- **`.finally()`**: Execute cleanup code regardless of outcome

### Static Methods
- **`CustomPromise.resolve()`**: Create immediately resolved promises
- **`CustomPromise.reject()`**: Create immediately rejected promises
- **`CustomPromise.all()`**: Wait for all promises to resolve
- **`CustomPromise.race()`**: Return the first promise that settles
- **`CustomPromise.allSettled()`**: Wait for all promises to settle

### Advanced Features
- **Microtask Queue**: Uses `queueMicrotask()` with `setTimeout()` fallback
- **Promise Chaining**: Full support for `.then()` chaining
- **Thenable Support**: Handles objects with `.then()` methods
- **Error Propagation**: Proper error handling throughout chains
- **State Management**: Internal state tracking with getters

## 🚀 Installation

### Node.js
```bash
npm install custom-promise-library
```

### Browser
```html
<script src="custom-promise.js"></script>
```

### Direct Import
```javascript
const CustomPromise = require('./custom-promise.js');
```

## 📖 Usage Examples

### Basic Promise Creation

```javascript
const CustomPromise = require('./custom-promise.js');

// Simple resolved promise
const promise = new CustomPromise((resolve) => {
  resolve('Hello, World!');
});

promise.then((value) => {
  console.log(value); // "Hello, World!"
});
```

### Promise Chaining

```javascript
new CustomPromise((resolve) => {
  resolve(5);
})
.then((value) => {
  console.log('Step 1:', value); // 5
  return value * 2;
})
.then((value) => {
  console.log('Step 2:', value); // 10
  return value + 10;
})
.then((value) => {
  console.log('Final result:', value); // 20
});
```

### Error Handling

```javascript
new CustomPromise((resolve, reject) => {
  reject(new Error('Something went wrong'));
})
.catch((error) => {
  console.error('Caught error:', error.message);
})
.finally(() => {
  console.log('Cleanup completed');
});
```

### Static Methods

```javascript
// Promise.all - Wait for all promises
const promises = [
  CustomPromise.resolve('First'),
  CustomPromise.resolve('Second'),
  CustomPromise.resolve('Third')
];

CustomPromise.all(promises)
  .then((results) => {
    console.log(results); // ['First', 'Second', 'Third']
  });

// Promise.race - First to settle wins
const racePromises = [
  new CustomPromise(resolve => setTimeout(() => resolve('Fast'), 100)),
  new CustomPromise(resolve => setTimeout(() => resolve('Slow'), 500))
];

CustomPromise.race(racePromises)
  .then((result) => {
    console.log(result); // 'Fast'
  });
```

### Real-World API Example

```javascript
function fetchUserData(userId) {
  return new CustomPromise((resolve, reject) => {
    // Simulate API call
    setTimeout(() => {
      if (userId > 0) {
        resolve({ id: userId, name: 'John Doe', email: 'john@example.com' });
      } else {
        reject(new Error('Invalid user ID'));
      }
    }, 1000);
  });
}

// Usage with chaining
fetchUserData(123)
  .then((user) => {
    console.log('User loaded:', user.name);
    return fetchUserPosts(user.id);
  })
  .then((posts) => {
    console.log('Posts loaded:', posts.length);
  })
  .catch((error) => {
    console.error('Error:', error.message);
  });
```

## 🔧 API Reference

### Constructor

```javascript
new CustomPromise(executor)
```

- **executor**: Function that takes `resolve` and `reject` callbacks
- **resolve(value)**: Transitions promise to fulfilled state
- **reject(reason)**: Transitions promise to rejected state

### Instance Methods

#### `.then(onFulfilled, onRejected)`
- **onFulfilled**: Called when promise is fulfilled
- **onRejected**: Called when promise is rejected
- **Returns**: New promise for chaining

#### `.catch(onRejected)`
- **onRejected**: Called when promise is rejected
- **Returns**: New promise for chaining

#### `.finally(onFinally)`
- **onFinally**: Called when promise settles (fulfilled or rejected)
- **Returns**: New promise that preserves original state

### Static Methods

#### `CustomPromise.resolve(value)`
Creates an immediately resolved promise.

#### `CustomPromise.reject(reason)`
Creates an immediately rejected promise.

#### `CustomPromise.all(promises)`
- **promises**: Array of promises or values
- **Returns**: Promise that resolves with array of results
- **Behavior**: Rejects if any promise rejects

#### `CustomPromise.race(promises)`
- **promises**: Array of promises or values
- **Returns**: Promise that settles with first result

#### `CustomPromise.allSettled(promises)`
- **promises**: Array of promises or values
- **Returns**: Promise that resolves with array of settlement results

### Getters (for debugging)

- **`.state`**: Current promise state (`'pending'`, `'fulfilled'`, `'rejected'`)
- **`.value`**: Resolved value (if fulfilled)
- **`.reason`**: Rejection reason (if rejected)

## 🧪 Testing

Run the comprehensive test suite:

```bash
node test-examples.js
```

The test suite covers:
- Basic promise creation and resolution
- Promise chaining and error handling
- Static methods functionality
- Edge cases and error scenarios
- Comparison with native Promise behavior
- Real-world API simulation

## 🔍 Internal Architecture

### State Management
The promise maintains three internal states:
- **PENDING**: Initial state, waiting for resolution
- **FULFILLED**: Successfully resolved with a value
- **REJECTED**: Failed with a reason

### Microtask Queue
Uses `queueMicrotask()` for proper async behavior:
- Ensures callbacks execute after current synchronous code
- Falls back to `setTimeout(callback, 0)` for older environments
- Maintains Promise/A+ specification compliance

### Callback Queues
Internal arrays store callbacks for:
- Fulfillment handlers (`.then()` success callbacks)
- Rejection handlers (`.then()` error callbacks, `.catch()` callbacks)
- Finally handlers (`.finally()` callbacks)

## 📚 Learning Resources

### Key Concepts Demonstrated
1. **Closure-based State Storage**: Internal state management
2. **Callback Queues**: Managing multiple `.then()` calls
3. **Microtask Queues**: Proper async execution timing
4. **Promise Chaining**: Creating new promises for each `.then()`
5. **Error Propagation**: Automatic error handling through chains
6. **Thenable Support**: Handling promise-like objects

### Comparison with Native Promises
This implementation closely mirrors native JavaScript Promise behavior:
- Same API surface
- Compatible chaining behavior
- Identical error handling patterns
- Similar microtask timing

## 🚀 Publishing as NPM Package

### 1. Initialize Package
```bash
npm init -y
```

### 2. Update package.json
```json
{
  "name": "custom-promise-library",
  "version": "1.0.0",
  "description": "Educational JavaScript Promise implementation from scratch",
  "main": "custom-promise.js",
  "scripts": {
    "test": "node test-examples.js",
    "start": "node test-examples.js"
  },
  "keywords": [
    "promise",
    "javascript",
    "educational",
    "async",
    "es6",
    "microtask"
  ],
  "author": "Your Name",
  "license": "MIT",
  "repository": {
    "type": "git",
    "url": "https://github.com/yourusername/custom-promise-library.git"
  },
  "bugs": {
    "url": "https://github.com/yourusername/custom-promise-library/issues"
  },
  "homepage": "https://github.com/yourusername/custom-promise-library#readme"
}
```

### 3. Create Distribution Files
```bash
# Create minified version
npm install -g uglify-js
uglifyjs custom-promise.js -o dist/custom-promise.min.js

# Create ES6 module version
echo "export default CustomPromise;" > custom-promise.es6.js
cat custom-promise.js >> custom-promise.es6.js
```

### 4. Add Files to Package
```json
{
  "files": [
    "custom-promise.js",
    "custom-promise.es6.js",
    "dist/",
    "README.md"
  ]
}
```

### 5. Publish to NPM
```bash
npm login
npm publish
```

### 6. Optional: Add TypeScript Definitions
```typescript
// custom-promise.d.ts
declare class CustomPromise<T = any> {
  constructor(executor: (resolve: (value: T) => void, reject: (reason: any) => void) => void);
  
  then<U>(onFulfilled?: (value: T) => U | PromiseLike<U>, onRejected?: (reason: any) => U | PromiseLike<U>): CustomPromise<U>;
  catch<U>(onRejected: (reason: any) => U | PromiseLike<U>): CustomPromise<U>;
  finally(onFinally: () => void): CustomPromise<T>;
  
  static resolve<T>(value: T): CustomPromise<T>;
  static reject<T>(reason: any): CustomPromise<T>;
  static all<T>(promises: (T | PromiseLike<T>)[]): CustomPromise<T[]>;
  static race<T>(promises: (T | PromiseLike<T>)[]): CustomPromise<T>;
  static allSettled<T>(promises: (T | PromiseLike<T>)[]): CustomPromise<PromiseSettledResult<T>[]>;
  
  readonly state: 'pending' | 'fulfilled' | 'rejected';
  readonly value: T;
  readonly reason: any;
}

export = CustomPromise;
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Add tests for new functionality
4. Ensure all tests pass
5. Submit a pull request

## 📄 License

MIT License - see LICENSE file for details.

## 🙏 Acknowledgments

- ECMAScript Promise/A+ specification
- Native JavaScript Promise implementation
- Community feedback and testing

---

**Note**: This library is primarily for educational purposes. For production use, consider using native JavaScript Promises or established libraries like Bluebird. #   C u s t o m - P r o m i s e - L i b r a r y  
 