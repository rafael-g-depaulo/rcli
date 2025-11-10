import { Args, Command, Flags } from '@oclif/core'
import { makeCommand } from '../../utils/makeCommand.js'

// class Hello extends Command {
//   static args = {
//     person: Args.string({ description: 'Person to say hello to', required: true }),
//   }
//   static description = 'Say hello'
//   static examples = [
//     `<%= config.bin %> <%= command.id %> friend --from oclif
// hello friend from oclif! (./src/commands/hello/index.ts)
// `,
//   ]
//   static flags = {
//     from: Flags.string({ char: 'f', description: 'Who is saying hello', required: true }),
//   }

//   async run(): Promise<void> {
//     const { args, flags } = await this.parse(Hello)

//     this.log(`hello ${args.person} from ${flags.from}! (./src/commands/hello/index.ts)`)
//   }
// }

const _Hello = makeCommand({
  args: {
    person: Args.string({ description: "Person to say hello to", required: true })
  },
  description: "say hello",
  examples: [],
  flags: { from: Flags.string({ char: 'f', description: "who is saying hellor", required: true }) },
  run: ({ flags, args }) => {
    console.log("SADASDASDASD", args)

  }
})

export default _Hello
