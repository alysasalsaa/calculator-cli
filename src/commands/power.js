const { Command } = require('commander')
const chalk = require('chalk')

const power = new Command('power')

power
  .alias('pow')
  .description('Raise a number to the power of another')
  .argument('<base>', 'Base number')
  .argument('<exponent>', 'Exponent number')
  .action((base, exponent) => {
    const b = Number(base)
    const e = Number(exponent)
    const result = Math.pow(b, e)
    console.log(chalk.green(`${b} ^ ${e}`))
    console.log(chalk.cyan(`Result: ${result}`))
  })

module.exports = power