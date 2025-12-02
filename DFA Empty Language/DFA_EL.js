// Determine if DFA recognizes the empty language.
// Run with: node DFA_EL.js

const ALPHABET = ['a', 'b'];

// Main function
// Checks if any accepting state can be reached on a DFA. If it can, return 0. If it can't, return 1.
function isEmptyLanguage(dfa) {
  const n = dfa.numStates;
  const checked = new Array(n).fill(false);
  const queue = [];

  queue.push(dfa.startState);
  checked[dfa.startState] = true;

  // BFS loop
  // If the current state is an accepting state, return 0. Accepting state is reachable. Language is not empty.
  while (queue.length > 0) {
    // Remove first in line, set it equal to currentState.
    const currentState = queue.shift();

    // Return 0 if on accepting state
    if (dfa.acceptingStates.includes(currentState)) {
      return 0;
    }

    const nextStates = dfa.transitions[currentState];

    // Loop over indices 0, 1 for a and b
    for (let symbolIndex = 0; symbolIndex < ALPHABET.length; symbolIndex++) {
      const nextState = nextStates[symbolIndex];
      if (!checked[nextState]) {
        checked[nextState] = true;
        // push new state(s) in queue and go back to top of while loop
        queue.push(nextState);
      }
    }
  }

  // BFS finishes with no accepting states. No accepting states are reachable: Language is empty.
  return 1;
}

// Calls isEmptyLanguage and prints its output and DFA
function checkAndPrint(header, dfa) {
  console.log(` `);
  console.log(` `);
  console.log(`    ${header}`);
  console.log(`Number of States: ${dfa.numStates}`);
  console.log(`Alphabet: {a, b}`);
  console.log(`Start State: q${dfa.startState}`);

  // for loops for printing accepting states and transitions arrays
  let aState = [];
  for (let i = 0; i < dfa.acceptingStates.length; i++) {
    let q = dfa.acceptingStates[i];
    aState.push("q" + q);
  }
  console.log(`Accepting States: { ${aState.join(', ')} }`);

  console.log('Transitions:');
  for (let i = 0; i < dfa.numStates; i++) {
    const nextStates = dfa.transitions[i]; 
    console.log(`from q${i}:  a → q${nextStates[0]},  b → q${nextStates[1]}`);
  }

  const empty = isEmptyLanguage(dfa);
  if (empty) {
    console.log('Language is empty');
  } else {
    console.log('Language is NOT empty');
  }
}

// Example DFA: NON-EMPTY language
const dfa1 = {
  numStates: 2,
  alphabet: ['a', 'b'],
  startState: 0,
  acceptingStates: [1],
  transitions: [
    // For q0
    // [a -> 1, b -> 0]
    [1, 0], 
    // For q1
    [1, 1]  
  ]
};

// Empty Language
const dfa2 = {
  numStates: 3,
  alphabet: ['a', 'b'],
  startState: 0,
  acceptingStates: [2],
  // No transitions to accepting state
  transitions: [
    // For q0
    [1, 0], 
    // For q1
    [1, 1],  
    // For q2
    [2, 2]
  ]
};

// Empty Language
const dfa3 = {
  numStates: 3,
  alphabet: ['a', 'b'],
  startState: 0,
  acceptingStates: [1, 2],
  // No transitions to accepting states
  transitions: [
    // For q0
    [0, 0], 
    // For q1
    [0, 1],  
    // For q2
    [2, 2]
  ]
};

checkAndPrint('Example: NON-EMPTY language', dfa1);
checkAndPrint('Example: EMPTY language. Can not reach accepting state.', dfa2);
checkAndPrint('Example: EMPTY language. Can not reach accepting states', dfa3);

