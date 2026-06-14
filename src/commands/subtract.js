const { Command } = require('commander')
const chalk = require('chalk')

const subtract = new Command('subtract')

subtract
  .alias('sub')
  .description('Subtract numbers (left to right)')
  .argument('<numbers...>', 'Numbers to subtract')
  .action((numbers) => {
    const nums = numbers.map(Number)
    const result = nums.reduce((a, b) => a - b)
    console.log(chalk.green(`Numbers: ${nums.join(' - ')}`))
    console.log(chalk.cyan(`Result: ${result}`))
  })

module.exports = subtract