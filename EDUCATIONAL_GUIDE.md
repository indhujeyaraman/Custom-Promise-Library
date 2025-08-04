# Educational Guide: Custom Promise Library

## 🎯 Learning Objectives

This Custom Promise Library implementation is designed to teach you the fundamental concepts behind JavaScript Promises. By studying this code, you'll understand:

### 1. **Promise State Management**
- How promises maintain internal state (`pending`, `fulfilled`, `rejected`)
- Why promises can only be settled once
- How state transitions work internally

### 2. **Microtask Queue Understanding**
- Why promise callbacks execute asynchronously
- How `queueMicrotask()` ensures proper timing
- The difference between microtasks and macrotasks

### 3. **Promise Chaining Mechanics**
- How `.then()` creates new promises
- Why chaining works the way it does
- How values flow through promise chains

### 4. **Error Handling Patterns**
- How errors propagate through chains
- Why `.catch()` can recover from errors
- How `.finally()` works regardless of outcome

## 🔍 Key Concepts Explained

### State Management
```javascript
// Internal state constants
static PENDING = 'pending';
static FULFILLED = 'fulfilled';
static REJECTED = 'rejected';

// State storage
this._state = CustomPromise.PENDING;
this._value = undefined;
this._reason = undefined;
```

**Learning Point**: Promises have three distinct states and can only transition from `pending` to either `fulfilled` or `rejected`. Once settled, they cannot change state again.

### Microtask Queue
```javascript
_queueMicrotask(() => {
  this._fulfillCallbacks.forEach(callback => {
    try {
      callback(this._value);
    } catch (error) {
      console.error('Error in fulfillment callback:', error);
    }
  });
});
```

**Learning Point**: Promise callbacks are queued as microtasks, ensuring they execute after the current synchronous code but before the next event loop iteration.

### Promise Chaining
```javascript
then(onFulfilled, onRejected) {
  return new CustomPromise((resolve, reject) => {
    // Create wrapper functions that handle the callbacks
    const handleFulfillment = (value) => {
      try {
        if (typeof onFulfilled !== 'function') {
          resolve(value); // Pass through if no handler
          return;
        }
        const result = onFulfilled(value);
        resolve(result); // Resolve with the result
      } catch (error) {
        reject(error); // Reject if callback throws
      }
    };
    // ... similar for rejection handling
  });
}
```

**Learning Point**: Each `.then()` call creates a new promise. The new promise resolves/rejects based on what the callback returns or throws.

### Error Propagation
```javascript
catch(onRejected) {
  return this.then(null, onRejected);
}
```

**Learning Point**: `.catch()` is just a shorthand for `.then(null, onRejected)`. Errors automatically propagate through the chain until caught.

## 🧠 Deep Dive: How It All Works

### 1. **Promise Creation**
When you create a new promise:
1. Internal state is set to `pending`
2. Callback queues are initialized
3. Executor function is called immediately
4. `resolve` and `reject` functions are provided to the executor

### 2. **Promise Resolution**
When `resolve()` is called:
1. Check if promise is already settled (if so, ignore)
2. Handle promise chaining (if value is another promise)
3. Handle thenable objects (objects with `.then()` method)
4. Update state to `fulfilled` and store value
5. Queue all fulfillment callbacks as microtasks

### 3. **Promise Rejection**
When `reject()` is called:
1. Check if promise is already settled (if so, ignore)
2. Update state to `rejected` and store reason
3. Queue all rejection callbacks as microtasks

### 4. **Callback Execution**
When callbacks are queued:
1. If promise is still pending, add to appropriate queue
2. If promise is already settled, execute immediately as microtask
3. Handle errors in callbacks by rejecting the new promise

## 📚 Static Methods Explained

### `CustomPromise.resolve()`
```javascript
static resolve(value) {
  return new CustomPromise((resolve) => resolve(value));
}
```
**Purpose**: Creates an immediately resolved promise. Useful for converting values to promises.

### `CustomPromise.reject()`
```javascript
static reject(reason) {
  return new CustomPromise((resolve, reject) => reject(reason));
}
```
**Purpose**: Creates an immediately rejected promise. Useful for error handling.

### `CustomPromise.all()`
```javascript
static all(promises) {
  return new CustomPromise((resolve, reject) => {
    const results = new Array(promises.length);
    let completedCount = 0;
    let hasRejected = false;

    promises.forEach((promise, index) => {
      promise.then((value) => {
        if (!hasRejected) {
          results[index] = value;
          completedCount++;
          if (completedCount === promises.length) {
            resolve(results);
          }
        }
      }).catch((reason) => {
        if (!hasRejected) {
          hasRejected = true;
          reject(reason);
        }
      });
    });
  });
}
```
**Purpose**: Waits for all promises to resolve. If any promise rejects, the result rejects.

### `CustomPromise.race()`
```javascript
static race(promises) {
  return new CustomPromise((resolve, reject) => {
    promises.forEach((promise) => {
      promise.then(resolve, reject);
    });
  });
}
```
**Purpose**: Returns the first promise that settles (resolves or rejects).

### `CustomPromise.allSettled()`
```javascript
static allSettled(promises) {
  return new CustomPromise((resolve) => {
    const results = new Array(promises.length);
    let completedCount = 0;

    promises.forEach((promise, index) => {
      promise.then((value) => {
        results[index] = { status: 'fulfilled', value };
        completedCount++;
        if (completedCount === promises.length) {
          resolve(results);
        }
      }).catch((reason) => {
        results[index] = { status: 'rejected', reason };
        completedCount++;
        if (completedCount === promises.length) {
          resolve(results);
        }
      });
    });
  });
}
```
**Purpose**: Waits for all promises to settle and returns results for each.

## 🎓 Advanced Concepts

### Thenable Objects
```javascript
// Handle thenable objects (objects with .then method)
if (value && typeof value.then === 'function') {
  try {
    value.then(this._resolve, this._reject);
    return;
  } catch (error) {
    this._reject(error);
    return;
  }
}
```
**Learning Point**: Promises can resolve with objects that have a `.then()` method. This enables interoperability with different promise implementations.

### Error Handling in Callbacks
```javascript
try {
  const result = onFulfilled(value);
  resolve(result);
} catch (error) {
  reject(error);
}
```
**Learning Point**: If a `.then()` callback throws an error, the new promise is rejected with that error.

### Multiple Resolution Prevention
```javascript
if (this._state !== CustomPromise.PENDING) {
  return;
}
```
**Learning Point**: Promises can only be settled once. Subsequent calls to `resolve()` or `reject()` are ignored.

## 🔧 Practical Applications

### 1. **API Call Wrapping**
```javascript
function fetchData(url) {
  return new CustomPromise((resolve, reject) => {
    // Simulate API call
    setTimeout(() => {
      if (Math.random() > 0.5) {
        resolve({ data: 'Success' });
      } else {
        reject(new Error('API Error'));
      }
    }, 1000);
  });
}
```

### 2. **Sequential Operations**
```javascript
fetchData('/users')
  .then(users => fetchData(`/users/${users[0].id}`))
  .then(user => fetchData(`/users/${user.id}/posts`))
  .then(posts => console.log(posts))
  .catch(error => console.error(error));
```

### 3. **Parallel Operations**
```javascript
CustomPromise.all([
  fetchData('/users'),
  fetchData('/posts'),
  fetchData('/comments')
])
.then(([users, posts, comments]) => {
  console.log('All data loaded');
})
.catch(error => console.error(error));
```

## 🧪 Testing Your Understanding

Try implementing these features yourself:

1. **Promise.any()**: Resolves when any promise resolves, rejects when all promises reject
2. **Promise.try()**: Executes a function and returns a promise
3. **Promise.delay()**: Creates a promise that resolves after a delay
4. **Promise.retry()**: Retries a promise-returning function multiple times

## 📖 Further Reading

- [Promise/A+ Specification](https://promisesaplus.com/)
- [MDN Promise Documentation](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise)
- [JavaScript Event Loop](https://developer.mozilla.org/en-US/docs/Web/JavaScript/EventLoop)
- [Microtasks vs Macrotasks](https://javascript.info/microtask-queue)

## 🎯 Key Takeaways

1. **Promises are state machines** with three distinct states
2. **Microtasks ensure proper timing** for promise callbacks
3. **Chaining creates new promises** for each `.then()` call
4. **Errors propagate automatically** through promise chains
5. **Static methods provide utility functions** for common patterns
6. **Thenable support enables interoperability** between promise implementations

This implementation demonstrates all the core concepts you need to understand how JavaScript Promises work internally. Use it as a reference when working with native promises or building your own async patterns! 