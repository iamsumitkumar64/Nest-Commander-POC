import { Command, CommandRunner, Option } from 'nest-commander';

@Command({
    name: 'greet',
    description: 'A simple greeting command',
})
export class GreetCommand extends CommandRunner {
    constructor() {
        super();
    }

    async run(inputs: string[], options: any): Promise<void> {
        const name = inputs[0] || 'Stranger';
        let message = `Hello, ${name}! Welcome to Nest Commander.`;;

        if (options.loud) {
            message = message.toUpperCase();
        }

        console.log(message);
        process.exit(0);
    }

    @Option({
        flags: '-l, --loud',
        description: 'Make the greeting loud (ALL CAPS)',
        required: false,
    })
    parseLoud(val: string): boolean {
        return val === 'true' || typeof val === 'undefined';
    }
}
