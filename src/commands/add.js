const { Command } = require('commander')
const chalk = require('chalk')

const add = new Command('add')

add
  .description('Add multiple numbers')
  .argument('<numbers...>', 'Numbers to add')
  .option('-f, --float', 'Allow floating point numbers')
  .addCommand(
    new Command('even')
      .description('Add only even numbers')
      .argument('<numbers...>', 'Numbers to filter and add')
      .action((numbers) => {
        const nums = numbers.map(Number)
        const evens = nums.filter(n => n % 2 === 0)
        if (evens.length === 0) return console.log(chalk.yellow('No even numbers found.'))
        const result = evens.reduce((a, b) => a + b, 0)
        console.log(chalk.green(`Even numbers: ${evens.join(', ')}`))
        console.log(chalk.cyan(`Result: ${result}`))
      })
  )
  .addCommand(
    new Command('odd')
      .description('Add only odd numbers')
      .argument('<numbers...>', 'Numbers to filter and add')
      .action((numbers) => {
        const nums = numbers.map(Number)
        const odds = nums.filter(n => n % 2 !== 0)
        if (odds.length === 0) return console.log(chalk.yellow('No odd numbers found.'))
        const result = odds.reduce((a, b) => a + b, 0)
        console.log(chalk.green(`Odd numbers: ${odds.join(', ')}`))
        console.log(chalk.cyan(`Result: ${result}`))
      })
  )
  .action((numbers, options) => {
    const nums = numbers.map(Number)
    if (!options.float && nums.some(n => !Number.isInteger(n))) {
      return console.log(chalk.red('Error: Use -f flag for floating point numbers.'))
    }
    const result = nums.reduce((a, b) => a + b, 0)
    console.log(chalk.green(`Numbers: ${nums.join(' + ')}`))
    console.log(chalk.cyan(`Result: ${result}`))
  })

module.exports = add