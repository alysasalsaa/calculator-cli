const { Command } = require('commander')
const chalk = require('chalk')

const sqrt = new Command('sqrt')

sqrt
  .description('Calculate square root of a number')
  .argument('<number>', 'Number to calculate square root of')
  .action((number) => {
    const n = Number(number)
    if (n < 0) {
      return console.log(chalk.red('Error: Cannot calculate square root of a negative number.'))
    }
    const result = Math.sqrt(n)
    console.log(chalk.green(`√${n}`))
    console.log(chalk.cyan(`Result: ${result}`))
  })

module.exports = sqrt