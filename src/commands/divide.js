const { Command } = require('commander')
const chalk = require('chalk')

const divide = new Command('divide')

divide
  .alias('div')
  .description('Divide numbers (left to right)')
  .argument('<numbers...>', 'Numbers to divide')
  .action((numbers) => {
    const nums = numbers.map(Number)
    if (nums.slice(1).some(n => n === 0)) {
      return console.log(chalk.red('Error: Division by zero is not allowed.'))
    }
    const result = nums.reduce((a, b) => a / b)
    console.log(chalk.green(`Numbers: ${nums.join(' ÷ ')}`))
    console.log(chalk.cyan(`Result: ${result}`))
  })

module.exports = divide