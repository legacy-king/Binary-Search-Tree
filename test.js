import { Tree } from './binary.js';

console.log("Testing with simple array");
const tree1 = new Tree([1,2,3,4,5,6,7,8,9]);

tree1.prettyPrint();

console.log("\n Testing with messy Array (unsorted + duplicates):");
const testArray = [1,8,3,9,2,987,90,100,784,234]
const tree2 = new Tree(testArray);
tree2.prettyPrint();


console.log('\n🔍 Testing includes:');
console.log('Has 5?', tree2.includes(5));     // true
console.log('Has 23?', tree2.includes(23));   // true
console.log('Has 100?', tree2.includes(100)); // false
console.log('Has 1?', tree2.includes(1));     // true

console.log('\n📏 Checking tree structure:');
console.log('Root value:', tree1.root.data);  // Should be 5
console.log('Root left:', tree1.root.left.data);  // Should be 3
console.log('Root right:', tree1.root.right.data);  // Should be 8
console.log('Root left-left:', tree1.root.left.left.data);  // Should be 2
console.log('Root left-right:', tree1.root.left.right.data);  // Should be 4

console.log('\n➕ Testing insert:');
tree1.insert(10);
tree1.insert(0);
tree1.insert(5.5);

console.log('After inserting 10, 0, and 5.5:');
tree1.prettyPrint();

console.log('Has 10?', tree1.includes(10));  // true
console.log('Has 0?', tree1.includes(0));    // true
console.log('Has 5.5?', tree1.includes(5.5));  // true

console.log('\n🗑️ Testing deleteItem:');

console.log('Original tree:');
tree1.prettyPrint();

// Test Case 1: Delete leaf node
tree1.deleteItem(10);
console.log('\nAfter deleting 10 (leaf):');
tree1.prettyPrint();

// Test Case 2: Delete node with one child
tree1.deleteItem(2);
console.log('\nAfter deleting 2 (one child):');
tree1.prettyPrint();

// Test Case 3: Delete node with two children
tree1.deleteItem(5);
console.log('\nAfter deleting 5 (root, two children):');
tree1.prettyPrint();

// Verify deletions
console.log('\nVerifying deletions:');
console.log('Has 10?', tree1.includes(10));  // false
console.log('Has 2?', tree1.includes(2));    // false
console.log('Has 5?', tree1.includes(5));    // false
console.log('Has 8?', tree1.includes(8));    // true (still there)

console.log('\n🌊 Testing levelOrderForEach:');
const values = [];
tree1.levelOrderForEach((value) => values.push(value));
console.log('Level order:', values);

console.log('\n🌳 Testing depth-first traversals:');

const inOrder = [];
const preOrder = [];
const postOrder = [];

tree1.inOrderForEach((value) => inOrder.push(value));
tree1.preOrderForEach((value) => preOrder.push(value));
tree1.postOrderForEach((value) => postOrder.push(value));

console.log('In-order:', inOrder);
console.log('Pre-order:', preOrder);
console.log('Post-order:', postOrder);

console.log('\n📏 Testing height:');
console.log('Height of 5.5 (root):', tree1.height(5.5));  // Should be 3
console.log('Height of 3:', tree1.height(3));   // Should be 2
console.log('Height of 1:', tree1.height(1));   // Should be 1
console.log('Height of 0:', tree1.height(0));   // Should be 0 (leaf)
console.log('Height of 999:', tree1.height(999)); // Should be undefined

console.log('\n📍 Testing depth:');
console.log('Depth of 5.5 (root):', tree1.depth(5.5));  // 0
console.log('Depth of 3:', tree1.depth(3));   // 1
console.log('Depth of 1:', tree1.depth(1));   // 2
console.log('Depth of 0:', tree1.depth(0));   // 3
console.log('Depth of 999:', tree1.depth(999)); // undefined

// ... (keep all your existing tests above)

console.log('\n'.repeat(3));
console.log('='.repeat(60));
console.log('🚀 DRIVER SCRIPT - OFFICIAL ASSIGNMENT TEST');
console.log('='.repeat(60));

// 1. Create tree from random numbers < 100
function getRandomArray(size) {
    return Array.from({ length: size }, () => Math.floor(Math.random() * 100));
}

const randomArray = getRandomArray(15);
console.log('\n📊 Random array:', randomArray);

const driverTree = new Tree(randomArray);
console.log('\n🌳 Initial tree:');
driverTree.prettyPrint();

// 2. Confirm balanced
console.log('\n⚖️  Is balanced?', driverTree.isBalanced());  // Should be true

// 3. Print all traversals
console.log('\n📋 Level order:');
const levelOrder = [];
driverTree.levelOrderForEach(val => levelOrder.push(val));
console.log(levelOrder);

console.log('\n📋 Pre order:');
const preOrderVals = [];
driverTree.preOrderForEach(val => preOrderVals.push(val));
console.log(preOrderVals);

console.log('\n📋 Post order:');
const postOrderVals = [];
driverTree.postOrderForEach(val => postOrderVals.push(val));
console.log(postOrderVals);

console.log('\n📋 In order:');
const inOrderVals = [];
driverTree.inOrderForEach(val => inOrderVals.push(val));
console.log(inOrderVals);

// 4. Unbalance by adding numbers > 100
console.log('\n💥 Unbalancing tree by adding: 101, 150, 200, 250, 300');
driverTree.insert(101);
driverTree.insert(150);
driverTree.insert(200);
driverTree.insert(250);
driverTree.insert(300);

console.log('\n🌳 Unbalanced tree:');
driverTree.prettyPrint();

// 5. Confirm unbalanced
console.log('\n⚖️  Is balanced after adding big numbers?', driverTree.isBalanced());  // Should be false

// 6. Rebalance
console.log('\n🔧 Rebalancing tree...');
driverTree.reBalance();

console.log('\n🌳 Rebalanced tree:');
driverTree.prettyPrint();

// 7. Confirm balanced again
console.log('\n⚖️  Is balanced after rebalancing?', driverTree.isBalanced());  // Should be true

// 8. Print all traversals again
console.log('\n📋 Level order (after rebalance):');
const levelOrder2 = [];
driverTree.levelOrderForEach(val => levelOrder2.push(val));
console.log(levelOrder2);

console.log('\n📋 Pre order (after rebalance):');
const preOrder2 = [];
driverTree.preOrderForEach(val => preOrder2.push(val));
console.log(preOrder2);

console.log('\n📋 Post order (after rebalance):');
const postOrder2 = [];
driverTree.postOrderForEach(val => postOrder2.push(val));
console.log(postOrder2);

console.log('\n📋 In order (after rebalance):');
const inOrder2 = [];
driverTree.inOrderForEach(val => inOrder2.push(val));
console.log(inOrder2);

console.log('\n' + '='.repeat(60));
console.log('✅ DRIVER SCRIPT COMPLETE!');
console.log('='.repeat(60));