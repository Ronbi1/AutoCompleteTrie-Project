const AutoCompleteTrie = require('./AutoCompleteTrie');
const readline = require('readline');

const trie = new AutoCompleteTrie();
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

console.log('=== AutoComplete Trie Console ===');
console.log("Type 'help' for commands\n")

rl.setPrompt('> ');
rl.prompt();

rl.on('line', (line) => {
    const parts = line.trim().split(' ');
    const command = parts[0];
    const argument = parts[1] || "";

    switch (command) {
        case 'add':
            if (argument) {
                trie.addWord(argument);
                console.log(`✓ Added '${argument}' to dictionary`);
            } else {
                console.log("Please provide a word to add.");
            }
            break;
        case 'find':
            const exists = trie.findWord(argument);
            if (exists) {
                console.log(`✓ '${argument}' exists in dictionary`);
            } else {
                console.log(`✗ '${argument}' not found in dictionary`);
            }
            break;
        case 'complete':
            const suggestion = trie.predictWords(argument);
            if (suggestion.length > 0) {
                console.log(`Suggestions for '${argument}': ${suggestion.join(', ')}`);
            } else {
                console.log(`No suggestions for '${argument}'`);
            }
            break;
        case 'help':
            console.log(`Commands:`);
            console.log(` add <word>      - Add word to dictionary`);
            console.log(` find <word>     - Check if word exists`);
            console.log(`complete <prefix> - Get completions`);
            console.log(`help           - Show this message`);
            console.log(`exit           - Quit program`);
            break;
        case 'exit':
            rl.close();
            break;
        case '':
            break;
        default:
            console.log(`Unknown command: '${command}'. Type 'help' for list.`);
            break;
    }
    console.log("");
    rl.prompt();
}).on('close', () => {
    console.log('Goodbye!');
    process.exit(0);
})