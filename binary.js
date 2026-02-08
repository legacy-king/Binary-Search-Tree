class Node {
  constructor(data) {
    this.data = data;
    this.left = null;
    this.right = null;
  }
}

class Tree {
  constructor(array) {
    // Remove duplicates and sort
    const unique = [...new Set(array)].sort((a, b) => a - b);
    this.root = this.buildTree(unique);
  }
  
  buildTree(array) {
    if (array.length === 0) return null;
    
    const mid = Math.floor(array.length / 2);
    const node = new Node(array[mid]);
    
    node.left = this.buildTree(array.slice(0, mid));
    node.right = this.buildTree(array.slice(mid + 1));
    
    return node;
  }
  
  prettyPrint(node = this.root, prefix = '', isLeft = true) {
    if (node === null) return;
    
    this.prettyPrint(node.right, `${prefix}${isLeft ? '│   ' : '    '}`, false);
    console.log(`${prefix}${isLeft ? '└── ' : '┌── '}${node.data}`);
    this.prettyPrint(node.left, `${prefix}${isLeft ? '    ' : '│   '}`, true);
  }

  includes(value, node = this.root) {
    if(node === null) {
        return false;
    }
    if(node.data === value) {
        return true;
    }

    if(value < node.data) {
        return this.includes(value, node.left);
    }else {
        return this.includes(value, node.right);
    }
  }

  insert(value, node = this.root) {
if (node === null){
    this.root = new Node(value);
    return;
}

if (node.data === value) {
return; // No duplicates allowed
}

if (value < node.data) {
    if (node.left === null) {
        node.left = new Node(value);
    } else {
        this.insert(value, node.left);
    }
} else {
    if (node.right === null) {
        node.right = new Node(value);
    } else {
        this.insert(value, node.right);
    }
}
  }

  deleteItem(value, node = this.root) {
    if (node === null) {
        return null;
    }
    if (value < node.data) {
        node.left = this.deleteItem(value, node.left);
        return node;
    }else if (value > node.data) {
        node.right = this.deleteItem(value, node.right);
        return node;
    }else {
        // Node to delete found
        if (node.left === null && node.right === null) {
            return null;
        }
        if (node.left === null) {
            return node.right;
        }
        if (node.right === null) {
            return node.left;
        }
        // Node has two children
        const minNode = this.findMin(node.right);
        node.data = minNode.data;
        node.right = this.deleteItem(minNode.data, node.right);
    }
    return node;
  }

  findMin(node) {
    while (node.left !== null) {
      node = node.left;
    }
    return node;
  }
  levelOrderForEach(callback) {
    if (!this.root) return;

    const queue = [this.root];
    while (queue.length > 0) {
        const current = queue.shift();
        callback(current.data);
        if (current.left) queue.push(current.left);
        if (current.right) queue.push(current.right);
    }
  }
  inOrderForEach(callback, node = this.root) {
    if (node === null) return;
    this.inOrderForEach(callback, node.left);
    callback(node.data);
    this.inOrderForEach(callback, node.right);  
  }

  preOrderForEach(callback, node = this.root) {
    if (node === null) return;

    callback(node.data);
    this.preOrderForEach(callback, node.left);
    this.preOrderForEach(callback, node.right);  
  }

  postOrderForEach(callback, node = this.root) {
    if (node === null) return;
    this.postOrderForEach(callback, node.left);
    this.postOrderForEach(callback, node.right);
    callback(node.data);
  }

  height(value, node = this.root) {
    if (node === null) {
        return undefined;
    }
    if (node.data === value) {
        return this.calculateHeight(node);
    }
    if (value < node.data) {
        return this.height(value, node.left);
    } else {
        return this.height(value, node.right);
    }
}
    calculateHeight(node) {
        if (node === null) {
            return -1;
        }
        const leftHeight = this.calculateHeight(node.left);
        const rightHeight = this.calculateHeight(node.right);
        return Math.max(leftHeight, rightHeight) + 1;   
    }
    depth(value, node = this.root, currentDepth = 0) {
        if (node === null) {
            return undefined;
        }
        if (node.data === value) {
            return currentDepth;
        }
        if (value < node.data) {
            return this.depth(value, node.left, currentDepth + 1);
        } else {
            return this.depth(value, node.right, currentDepth + 1);
        }
    }

    isBalanced(node = this.root) {
        if (node === null) {
            return true;
        }
        const leftHeight = this.calculateHeight(node.left);
        const rightHeight = this.calculateHeight(node.right);
        if (Math.abs(leftHeight - rightHeight) > 1) {
            return false;
        }
        return this.isBalanced(node.left) && this.isBalanced(node.right);
    }

    reBalance() {
        const values = [];
        this.inOrderForEach(value => values.push(value));
        this.root = this.buildTree(values);
    }
    
}

export { Tree, Node };