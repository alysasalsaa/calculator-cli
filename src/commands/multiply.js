const { Command } = require('commander')
const chalk = require('chalk')

const multiply = new Command('multiply')

multiply
  .alias('mul')
  .description('Multiply multiple numbers')
  .argument('<numbers...>', 'Numbers to multiply')
  .action((numbers) => {
    const nums = numbers.map(Number)
    const result = nums.reduce((a, b) => a * b, 1)
    console.log(chalk.green(`Numbers: ${nums.join(' × ')}`))
    console.log(chalk.cyan(`Result: ${result}`))
  })

module.exports = multiply