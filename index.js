#!/usr/bin/env node
const { Command } = require('commander')
const chalk = require('chalk')
const add      = require('./src/commands/add')
const subtract = require('./src/commands/subtract')
const multiply = require('./src/commands/multiply')
const divide   = require('./src/commands/divide')
const power    = require('./src/commands/power')
const sqrt     = require('./src/commands/sqrt')

const program = new Command()

program
  .name('calc')
  .description('Calculator CLI — A command line calculator')
  .version('1.0.0')

program.addCommand(add)
program.addCommand(subtract)
program.addCommand(multiply)
program.addCommand(divide)
program.addCommand(power)
program.addCommand(sqrt)

program.parse(process.argv)