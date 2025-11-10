import { Command } from '@oclif/core'

export default class World extends Command {
  static args = {}
  static description = 'Say hello world'
  static examples = [
    `<%= config.bin %> <%= command.id %>
hello world! (./src/commands/hello/world.ts)
`,
  ]
  static flags = {}

  async run(): Promise<void> {
    const { } = await this.parse(World) // necessary, even if unused
    this.log('hello world! (./src/commands/hello/world.ts)')
  }
}
