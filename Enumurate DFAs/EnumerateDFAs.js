// Enumerate DFAs over alphabet {a, b} and print the first 20.
// Run with: node EnumerateDFAs.js

const ALPHABET = ['a', 'b'];

// Build transitions table from a number "code".
// There are 2 * numStates transitions total (each state has 2 symbols).
// Each transition picks a next state in {0, ..., numStates - 1}.
// We treat "code" as a base-numStates number that encodes all transitions.
function buildTransitions(numStates, code) {
  const totalTransitions = 2 * numStates;
  const entries = new Array(totalTransitions);

  let x = code;

  // Fill entries[] with digits in base-numStates
  for (let i = 0; i < totalTransitions; i++) {
    entries[i] = x % numStates;
    x = Math.floor(x / numStates);
  }

  // Turn entries[] into a 2D transitions array:
  // transitions[state][0] = next state on 'a'
  // transitions[state][1] = next state on 'b'
  const transitions = [];
  for (let q = 0; q < numStates; q++) {
    transitions[q] = [];
    // on 'a'
    transitions[q][0] = entries[2 * q];     
    // on 'b'
    transitions[q][1] = entries[2 * q + 1]; 
  }

  return transitions;
}

// Build all possible accepting sets for a given number of states.
// Each accepting set is an array of state indices, e.g. [0, 2].
// The order will be: [], [0], [1], [0,1] for numStates = 2.
function getAllAcceptingSets(numStates) {
  const result = [];
  const current = [];

  // Index is the state we are deciding accept or not accept for
  function backtrack(index) {
    // If index < 0, we have considered all states
    if (index < 0) {
      // store a copy of the current set
      result.push(current.slice());
      return;
    }

    // Case 1: state "index" is NOT accepting
    backtrack(index - 1);

    // Case 2: state "index" IS accepting
    current.push(index);
    backtrack(index - 1);
    current.pop();
  }

  // Start from the highest state index and go down
  backtrack(numStates - 1);
  return result;
}


// Print one DFA in a readable way.
function printDFA(dfaNumber, numStates, startState, acceptingStates, transitions) {
  console.log(`DFA #${dfaNumber}`);
  console.log(`Number of states: ${numStates}`);

  // List of states
  const states = [];
  for (let q = 0; q < numStates; q++) {
    states.push(`q${q}`);
  }
  console.log(`States: { ${states.join(', ')} }`);

  // Start state
  console.log(`Start state: q${startState}`);

  // Accepting states
  const acceptingLabels = [];
  for (let i = 0; i < acceptingStates.length; i++) {
    const q = acceptingStates[i];
    acceptingLabels.push(`q${q}`);
  }
  console.log(
    `Accepting states: { ${acceptingLabels.length > 0 ? acceptingLabels.join(', ') : ''} }`
  );

  // Transition table
  console.log('Transitions (on a, b):');
  for (let q = 0; q < numStates; q++) {
    const nextOnA = transitions[q][0];
    const nextOnB = transitions[q][1];
    console.log(`  from q${q}:  a → q${nextOnA},  b → q${nextOnB}`);
  }

  console.log('--------------------------------------------------');
}

// Enumerate DFAs over {a, b} and print the first maxToPrint.
function enumerateDFAs(maxToPrint) {
  let printed = 0;

  // Increase number of states: numStates = 1, 2, 3, ...
  for (let numStates = 1; ; numStates++) {
    // Number of possible transition tables: numStates^(2 * numStates)
    const numTransitionCodes = Math.pow(numStates, 2 * numStates);

    // All possible accepting sets (each is an array of states)
    const allAcceptingSets = getAllAcceptingSets(numStates);

    // Try every start state, every accepting set, and every transition table.
    for (let startState = 0; startState < numStates; startState++) {
      for (let i = 0; i < allAcceptingSets.length; i++) {
        const acceptingStates = allAcceptingSets[i];

        for (let code = 0; code < numTransitionCodes; code++) {
          const transitions = buildTransitions(numStates, code);

          printed++;
          printDFA(printed, numStates, startState, acceptingStates, transitions);

          if (printed >= maxToPrint) {
            return;
          }
        }
      }
    }
  }
}

// Enumerate and print the first 20 DFAs over alphabet {a, b}
enumerateDFAs(20);
