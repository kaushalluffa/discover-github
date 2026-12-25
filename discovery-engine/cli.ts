import { Command } from 'commander';

const program = new Command();

async function main(argv: string[]) {
     program.name('discovery-engine')
    .description("Discover and manage public GitHub repositories")
    .version('1.0.0')
    await program.parseAsync(argv);
}

main(process.argv)