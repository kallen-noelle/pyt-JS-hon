import * as fs from 'fs';
import { Lexer } from './lexer.js';
import { Parser } from './parser.js';
import { Generator } from './generator.js';

export function compile(input: string, outputFile?: string): string {
    // 临时去掉冗长打印，让程序更快
    // console.log("=== Input ===");
    // console.log(input);

    let tokens: any[] = [];
    let ast: any = null;
    let output: string = '';

    try {
        const lexer = new Lexer(input);
        tokens = lexer.tokenize();
        // console.log("\n=== Tokens ===");
        // tokens.forEach(t => console.log(`  ${t.type} at ${t.line}:${t.column} = ${JSON.stringify(t.value)}`));
    } catch (err: unknown) {
        console.error("\n⚠️  词法分析失败，但继续尝试编译部分内容");
        const message = err instanceof Error ? err.message : String(err);
        console.error(`Error: ${message}`);
    }

    try {
        const parser = new Parser(tokens);
        ast = parser.parse();
        // console.log("\n=== AST ===");
        // console.log(JSON.stringify(ast, null, 2));
    } catch (err: unknown) {
        console.error("\n⚠️  语法分析失败，但继续尝试编译部分内容");
        const message = err instanceof Error ? err.message : String(err);
        console.error(`Error: ${message}`);
    }

    try {
        const generator = new Generator();
        if (ast) {
            output = generator.generate(ast);
        }
    } catch (err: unknown) {
        console.error("\n⚠️  代码生成失败，但保存已生成的内容");
        const message = err instanceof Error ? err.message : String(err);
        console.error(`Error: ${message}`);
    }

    return output;
}

export function compileFile(filename: string, outputFile?: string): void {
    const source = fs.readFileSync(filename, 'utf8');
    const output = compile(source, outputFile);
    
    if (outputFile) {
        fs.writeFileSync(outputFile, output, 'utf8');
        console.log(`\n✅ 编译完成！已保存到 ${outputFile}`);
    } else {
        console.log("\n✅ 编译完成！");
        console.log(output);
    }
}

if (import.meta.url === `file://${process.argv[1]}`) {
    const args = process.argv.slice(2);
    if (args.length === 0) {
        console.error('Usage: pys <file.py> [output.js]');
        process.exit(1);
    }
    
    const inputFile = args[0];
    const outputFile = args[1] || inputFile.replace(/\.py$/, '.js');
    
    try {
        compileFile(inputFile, outputFile);
    } catch (err: unknown) {
        const message = err instanceof Error ? err.message : String(err);
        console.error(`\n❌ 严重错误: ${message}`);
        process.exit(1);
    }
}