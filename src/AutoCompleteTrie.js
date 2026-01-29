class TrieNode {
    constructor(key) {
        this.value = key;
        this.children = {};
        this.endOfWord = false;
    }
}

class AutoCompleteTrie {
    constructor() {
        this.root = new TrieNode();
    }

    addWord(word) {
        let currentNode = this.root;

        for (let char of word) {
            if (!currentNode.children[char]) {
                currentNode.children[char] = new TrieNode(char);
            }
            currentNode = currentNode.children[char];
        }
        currentNode.endOfWord = true;
    }

    findWord(word) {
        let currentNode = this.root;

        for (let char of word) {
            if (!currentNode.children[char]) {
                return false;
            }
            currentNode = currentNode.children[char];
        }
        return currentNode.endOfWord
    }

    predictWords(prefix) {
        let allWords = [];
        let lastNode = this._getRemainingTree(prefix, this.root)
        if (!lastNode) {
            return allWords;
        }

        allWords = this._allWordsHelper(prefix, lastNode, allWords);
        return allWords;
    }

    _getRemainingTree(prefix, node) {
        let currentNode = node;

        for (let char of prefix) {
            if (!currentNode.children[char]) {
                return null;
            }
            currentNode = currentNode.children[char];
        }
        return currentNode;
    }
    _allWordsHelper(prefix, node, allWords) {
        if (node.endOfWord) {
            allWords.push(prefix)
        }

        for (let char in node.children) {
            this._allWordsHelper(prefix + char, node.children[char], allWords)
        }
        return allWords;
    }
}

module.exports = AutoCompleteTrie;

// // 1. יוצרים את המכונה
// const myTrie = new AutoCompleteTrie();

// // 2. מכניסים מילים
// console.log("Adding words...");
// myTrie.addWord("cat");
// myTrie.addWord("car");
// myTrie.addWord("card");
// myTrie.addWord("dog");

// // 3. בודקים את התחזית!
// console.log("Prediction for 'ca':");
// console.log(myTrie.predictWords("ca"));