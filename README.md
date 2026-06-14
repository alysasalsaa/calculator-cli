# calculator-cli

A command line calculator built with Node.js and Commander.js.

## Installation

```bash
npm install
```

## Usage

```bash
# Addition
node index.js add 1 2 3 4 5

# Addition with float
node index.js add -f 1.5 2.5

# Add only even numbers
node index.js add even 1 2 3 4 5 6

# Add only odd numbers
node index.js add odd 1 2 3 4 5 6

# Subtraction
node index.js subtract 10 3 2

# Multiplication
node index.js multiply 2 3 4

# Division
node index.js divide 100 5 2

# Power
node index.js power 2 10

# Square root
node index.js sqrt 144

# Help
node index.js --help
```

## Tech Stack

- Node.js
- Commander.js
- Chalk