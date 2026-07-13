import { Command, CommandRunner } from "nest-commander";

@Command({
    name: "basic",
    description: "Basic example"
})
export class BasicCommand extends CommandRunner {
    constructor() {
        super();
    }

    async run(inputs: string[], options: any): Promise<void> {
        console.log('Basic Command',inputs);
        process.exit(0);
    }
}