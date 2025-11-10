/* eslint-disable object-shorthand */
/* eslint-disable perfectionist/sort-objects */

import { Args, Command, Config } from '@oclif/core'
import { ArgInput, FlagInput, ParserOutput } from '@oclif/core/interfaces'

type ArgDict = {
  [name: string]: unknown
}

type makeCommandArgs<TFlags extends ArgDict, TArgs extends ArgDict> = {
  args: ArgInput<TArgs>
  description: string
  examples: string[]
  flags: FlagInput<TFlags>
  run: (props: ParserOutput<TFlags, object, TArgs>) => void
}
export const makeCommand = <TFlags extends ArgDict, TArgs extends ArgDict>({
  args,
  description,
  examples,
  flags,
  run
}: makeCommandArgs<TFlags, TArgs>): new (argv: string[], config: Config) => Command =>
  class AB extends Command {
    static args = args
    static description = description
    static examples = examples
    static flags = flags

    async run(): Promise<void> {
      const p = await this.parse(AB)
      return run(p)
    }
  }

const Test = makeCommand({
  args: {
    name: Args.string({
      description: 'name to print',
      required: true,
    }),
    // { name: "name", input: [], parse: async () => "{}", description: 'name to print', required: true},
  },
  description: 'test command',
  examples: ['mycli test John'],
  flags: {},

  run: ({ args }) => {
    console.log(`Hello, ${args.name}!`)
  },
})

export default Test
