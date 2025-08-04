// Simple Custom Promise Test
const CustomPromise = require('./custom-promise.js');

console.log('🚀 Simple Custom Promise Test\n');

// 1. Basic Promise
console.log('1. Basic Promise:');
const basicPromise = new CustomPromise((resolve) => {
    console.log('  Creating promise...');
    resolve('Hello from CustomPromise!');
});

basicPromise.then((value) => {
    console.log('  ✅ Resolved:', value);
});

// 2. Promise with Delay
console.log('\n2. Promise with Delay:');
const delayedPromise = new CustomPromise((resolve) => {
    console.log('  Starting delayed operation...');
    setTimeout(() => {
        resolve('Delayed result!');
    }, 1000);
});

delayedPromise.then((value) => {
    console.log('  ✅ Delayed result:', value);
});

// 3. Promise Chaining
console.log('\n3. Promise Chaining:');
new CustomPromise((resolve) => resolve(5))
    .then(value => {
        console.log('  Step 1:', value);
        return value * 2;
    })
    .then(value => {
        console.log('  Step 2:', value);
        return value + 10;
    })
    .then(value => {
        console.log('  ✅ Final result:', value);
    });

// 4. Error Handling
console.log('\n4. Error Handling:');
new CustomPromise((resolve, reject) => {
    reject(new Error('Something went wrong!'));
})
.catch(error => {
    console.log('  ❌ Caught error:', error.message);
})
.finally(() => {
    console.log('  🧹 Cleanup completed');
});

// 5. Promise.all Example
console.log('\n5. Promise.all Example:');
const promises = [
    new CustomPromise(resolve => setTimeout(() => resolve('First'), 500)),
    new CustomPromise(resolve => setTimeout(() => resolve('Second'), 300)),
    new CustomPromise(resolve => setTimeout(() => resolve('Third'), 800))
];

CustomPromise.all(promises)
    .then(results => {
        console.log('  ✅ All completed:', results);
    });

console.log('\n🎉 Test completed! Check the results above.'); 