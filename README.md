DFA Program Collection

A collection of Node.js programs for constructing, validating, and analyzing Deterministic Finite Automata (DFAs), including determining whether a DFA recognizes the empty language and converting a DFA into a Turing Machine decider (TM-D).
This project demonstrates algorithmic reasoning, graph reachability analysis, and formal language concepts implemented in clear, modular JavaScript.

-Enumerate DFAs

 Generates all possible DFAs over a fixed alphabet and number of states by encoding transition functions programmatically.

-Validate DFAs
 Checks whether a DFA is structurally valid, including:
 
 Correct number of states
 
 Valid transition function
 
 Valid start and accept states
 
 Alphabet consistency

-Empty Language Detection
 
 Uses reachability analysis to determine whether any accept state is reachable from the start state.
 If no accept state is reachable, the DFA recognizes the empty language.

-DFA → TM-D Conversion
 
 Converts a DFA into an equivalent Turing Machine decider that halts on all inputs and accepts or rejects according to the DFA’s language.



How to Run

Make sure Node.js is installed.
Open any of the .js files and click "Run -> Start Debugging" 
