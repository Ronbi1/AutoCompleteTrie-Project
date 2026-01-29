const AutoCompleteTrie = require('../src/AutoCompleteTrie');

test("addWord should add a word to the trie And Creates nodes for each character", function () {
    const trie = new AutoCompleteTrie();
    trie.addWord('cat');

    expect(trie.root.children['c']).toBeDefined();
    expect(trie.root.children['c'].children['a']).toBeDefined();
    expect(trie.root.children['c'].children['a'].children['t']).toBeDefined();
})

test("should Sets endOfWord = true at the final character", function () {
    const trie = new AutoCompleteTrie();
    trie.addWord('cat');

    expect(trie.root.children['c'].children['a'].children['t'].endOfWord).toBe(true);
})

test("should Reuses existing paths when possible", function () {
    const trie = new AutoCompleteTrie();
    trie.addWord('car');

    const nodeC = trie.root.children['c'];
    const nodeA = trie.root.children['a'];


    trie.addWord('cat');

    expect(trie.root.children['c']).toBe(nodeC);
    expect(trie.root.children['a']).toBe(nodeA);
})

test("findWord should return true if word exists in trie or false otherwise", function () {
    const trie = new AutoCompleteTrie();
    trie.addWord('car');

    const truthy = trie.findWord('car');
    const falsy = trie.findWord('cat')

    expect(truthy).toBe(true);
    expect(falsy).toBe(false);
})

test("predictWords should returns array of all possible completions whith given prefix", function () {
    const trie = new AutoCompleteTrie();
    trie.addWord('cat');
    trie.addWord('car');
    trie.addWord('cap');

    const arrSuggestion = trie.predictWords("ca");

    expect(arrSuggestion.length).toBe(3);
    expect(arrSuggestion).toEqual(expect.arrayContaining(["cat", "car", "cap"]));

})