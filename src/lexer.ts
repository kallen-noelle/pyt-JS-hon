import { Token, TokenType } from './token.js';

const KEYWORDS: Record<string, TokenType> = {
    'def': TokenType.DEF,
    'class': TokenType.CLASS,
    'if': TokenType.IF,
    'elif': TokenType.ELIF,
    'else': TokenType.ELSE,
    'for': TokenType.FOR,
    'while': TokenType.WHILE,
    'return': TokenType.RETURN,
    'print': TokenType.PRINT,
    'in': TokenType.IN,
    'and': TokenType.AND,
    'or': TokenType.OR,
    'not': TokenType.NOT,
    'True': TokenType.TRUE,
    'False': TokenType.FALSE,
    'None': TokenType.NONE,
    'pass': TokenType.PASS,
    'break': TokenType.BREAK,
    'continue': TokenType.CONTINUE,
    'lambda': TokenType.LAMBDA,
    'is': TokenType.IS,
    'async': TokenType.ASYNC,
    'await': TokenType.AWAIT
};

export class Lexer {
    private input: string;
    private pos: number = 0;
    private line: number = 1;
    private column: number = 1;
    private tokens: Token[] = [];
    private indentStack: number[] = [0];
    private atLineStart: boolean = true;
    
    constructor(input: string) {
        this.input = input;
    }
    
    tokenize(): Token[] {
        while (this.pos < this.input.length) {
            if (this.atLineStart) {
                this.handleLineStart();
            }
            
            const char = this.input[this.pos];
            
            if (char === '\n') {
                this.handleNewline();
            } else if (char === ' ' || char === '\t') {
                this.advance();
            } else if (char === '#') {
                this.skipComment();
            } else {
                this.atLineStart = false;
                const token = this.nextToken();
                if (token.type !== TokenType.ERROR) {
                    this.tokens.push(token);
                }
            }
        }
        
        // 处理文件结束时的缩进
        while (this.indentStack.length > 1) {
            this.indentStack.pop();
            this.tokens.push({
                type: TokenType.DEDENT,
                value: null,
                line: this.line,
                column: this.column
            });
        }
        
        this.tokens.push({
            type: TokenType.EOF,
            value: null,
            line: this.line,
            column: this.column
        });
        
        return this.tokens;
    }
    
    private handleLineStart(): void {
        let indent = 0;
        
        // 计算当前行的缩进
        while (this.pos < this.input.length) {
            const char = this.input[this.pos];
            if (char === ' ') {
                indent++;
                this.advance();
            } else if (char === '\t') {
                indent += 4;
                this.advance();
            } else {
                break;
            }
        }
        
        // 如果是空行或注释行，跳过
        if (this.pos >= this.input.length) {
            return;
        }
        
        const nextChar = this.input[this.pos];
        if (nextChar === '\n' || nextChar === '#') {
            return;
        }
        
        // 处理缩进变化
        const lastIndent = this.indentStack[this.indentStack.length - 1];
        
        if (indent > lastIndent) {
            this.indentStack.push(indent);
            this.tokens.push({
                type: TokenType.INDENT,
                value: null,
                line: this.line,
                column: indent
            });
        } else if (indent < lastIndent) {
            while (this.indentStack.length > 1 && indent < this.indentStack[this.indentStack.length - 1]) {
                this.indentStack.pop();
                this.tokens.push({
                    type: TokenType.DEDENT,
                    value: null,
                    line: this.line,
                    column: indent
                });
            }
        }
    }
    
    private handleNewline(): void {
        this.advance();
        this.tokens.push({
            type: TokenType.NEWLINE,
            value: null,
            line: this.line,
            column: this.column
        });
        this.atLineStart = true;
    }
    
    private skipComment(): void {
        const startColumn = this.column;
        const startLine = this.line;
        let comment = '';
        
        // 检查多行注释
        if (this.pos < this.input.length && this.input[this.pos] === '#') {
            this.advance(); // 跳过第一个 #
            
            // 检查 ''' 或 """
            if (this.pos + 1 < this.input.length) {
                const next2 = this.input.slice(this.pos, this.pos + 3);
                if (next2 === "'''" || next2 === '"""') {
                    const quote = next2;
                    this.advance();
                    this.advance();
                    this.advance();
                    
                    // 读取多行注释内容
                    while (this.pos < this.input.length) {
                        if (this.input.slice(this.pos, this.pos + 3) === quote) {
                            this.advance();
                            this.advance();
                            this.advance();
                            break;
                        }
                        if (this.input[this.pos] === '\n') {
                            comment += '\n';
                            this.handleNewline();
                        } else {
                            comment += this.input[this.pos];
                            this.advance();
                        }
                    }
                    
                    this.tokens.push({
                        type: TokenType.MULTILINE_COMMENT,
                        value: comment,
                        line: startLine,
                        column: startColumn
                    });
                    return;
                }
            }
            
            // 单行注释
            while (this.pos < this.input.length && this.input[this.pos] !== '\n') {
                comment += this.input[this.pos];
                this.advance();
            }
            
            this.tokens.push({
                type: TokenType.COMMENT,
                value: comment,
                line: startLine,
                column: startColumn
            });
        }
    }
    
    private nextToken(): Token {
        const char = this.input[this.pos];
        const startColumn = this.column;
        const startLine = this.line;
        
        if (this.isDigit(char)) {
            return this.readNumber();
        }
        
        if (char === '"' || char === "'") {
            return this.readString();
        }
        
        if (this.isAlpha(char) || char === '_') {
            return this.readIdentifier();
        }
        
        if (this.isOperator(char)) {
            return this.readOperator();
        }
        
        if (this.isPunctuator(char)) {
            const type = this.getPunctuatorType(char);
            this.advance();
            return { type, value: char, line: startLine, column: startColumn };
        }
        
        this.advance();
        return {
            type: TokenType.ERROR,
            value: null,
            line: startLine,
            column: startColumn
        };
    }
    
    private readNumber(): Token {
        const startColumn = this.column;
        const startLine = this.line;
        let numStr = '';
        
        while (this.pos < this.input.length && this.isDigit(this.input[this.pos])) {
            numStr += this.input[this.pos];
            this.advance();
        }
        
        if (this.pos < this.input.length && this.input[this.pos] === '.') {
            numStr += '.';
            this.advance();
            while (this.pos < this.input.length && this.isDigit(this.input[this.pos])) {
                numStr += this.input[this.pos];
                this.advance();
            }
        }
        
        return {
            type: TokenType.NUMBER,
            value: parseFloat(numStr),
            line: startLine,
            column: startColumn
        };
    }
    
    private readString(): Token {
        const startColumn = this.column;
        const startLine = this.line;
        const quote = this.input[this.pos];
        this.advance();
        
        // 检查是否是多行字符串
        let isMultiline = false;
        if (this.pos + 1 < this.input.length && 
            this.input[this.pos] === quote && 
            this.input[this.pos + 1] === quote) {
            isMultiline = true;
            this.advance();
            this.advance();
        }
        
        let str = '';
        
        if (isMultiline) {
            // 多行字符串
            while (this.pos < this.input.length) {
                // 检查是否到达结束的三个引号
                if (this.input[this.pos] === quote && 
                    this.pos + 2 < this.input.length &&
                    this.input[this.pos + 1] === quote &&
                    this.input[this.pos + 2] === quote) {
                    this.advance();
                    this.advance();
                    this.advance();
                    break;
                }
                if (this.input[this.pos] === '\n') {
                    str += '\n';
                    this.line++;
                    this.column = 1;
                } else {
                    str += this.input[this.pos];
                    this.column++;
                }
                this.pos++;
            }
            
            // 如果多行字符串是单独的语句（文档字符串或注释），返回注释类型
            return {
                type: TokenType.MULTILINE_COMMENT,
                value: str,
                line: startLine,
                column: startColumn
            };
        } else {
            // 单行字符串
            while (this.pos < this.input.length && this.input[this.pos] !== quote) {
                if (this.input[this.pos] === '\\' && this.pos + 1 < this.input.length) {
                    this.advance();
                    const next = this.input[this.pos];
                    switch (next) {
                        case 'n': str += '\n'; break;
                        case 't': str += '\t'; break;
                        case '\\': str += '\\'; break;
                        case '"': str += '"'; break;
                        case "'": str += "'"; break;
                        default: str += next;
                    }
                } else {
                    str += this.input[this.pos];
                }
                this.advance();
            }
            
            this.advance();
            
            return {
                type: TokenType.STRING,
                value: str,
                line: startLine,
                column: startColumn
            };
        }
    }
    
    private readIdentifier(): Token {
        const startColumn = this.column;
        const startLine = this.line;
        let id = '';
        
        while (
            this.pos < this.input.length && 
            (this.isAlpha(this.input[this.pos]) || this.isDigit(this.input[this.pos]) || this.input[this.pos] === '_')
        ) {
            id += this.input[this.pos];
            this.advance();
        }
        
        const keywordType = KEYWORDS[id];
        if (keywordType !== undefined) {
            if (keywordType === TokenType.TRUE) {
                return { type: keywordType, value: true, line: startLine, column: startColumn };
            }
            if (keywordType === TokenType.FALSE) {
                return { type: keywordType, value: false, line: startLine, column: startColumn };
            }
            if (keywordType === TokenType.NONE) {
                return { type: keywordType, value: null, line: startLine, column: startColumn };
            }
            return { type: keywordType, value: id, line: startLine, column: startColumn };
        }
        
        return {
            type: TokenType.IDENTIFIER,
            value: id,
            line: startLine,
            column: startColumn
        };
    }
    
    private readOperator(): Token {
        const startColumn = this.column;
        const startLine = this.line;
        const char = this.input[this.pos];
        this.advance();
        
        const twoCharOp = char + (this.pos < this.input.length ? this.input[this.pos] : '');
        
        // 优先级：先检查三字符运算符，再检查两字符
        if (this.pos + 1 < this.input.length) {
            const threeCharOp = twoCharOp + this.input[this.pos + 1];
            
            // ** 和 **= 幂运算符
            if (threeCharOp === '**=') {
                this.advance();
                this.advance();
                return {
                    type: TokenType.POWEQ,
                    value: '**=',
                    line: startLine,
                    column: startColumn
                };
            }
            
            if (twoCharOp === '**') {
                this.advance();
                return {
                    type: TokenType.POW,
                    value: '**',
                    line: startLine,
                    column: startColumn
                };
            }
        }
        
        const twoCharTypes: Record<string, TokenType> = {
            '==': TokenType.EQEQ,
            '!=': TokenType.NOTEQ,
            '<=': TokenType.LTE,
            '>=': TokenType.GTE,
            '+=': TokenType.PLUSEQ,
            '-=': TokenType.MINUSEQ,
            '*=': TokenType.STAREQ,
            '/=': TokenType.SLASHEQ,
            '%=': TokenType.PERCENTEQ,
            '->': TokenType.ARROW
        };
        
        if (twoCharTypes[twoCharOp]) {
            this.advance();
            return {
                type: twoCharTypes[twoCharOp],
                value: twoCharOp,
                line: startLine,
                column: startColumn
            };
        }
        
        const singleCharTypes: Record<string, TokenType> = {
            '+': TokenType.PLUS,
            '-': TokenType.MINUS,
            '*': TokenType.STAR,
            '/': TokenType.SLASH,
            '%': TokenType.PERCENT,
            '=': TokenType.EQ,
            '<': TokenType.LT,
            '>': TokenType.GT
        };
        
        return {
            type: singleCharTypes[char] || TokenType.ERROR,
            value: char,
            line: startLine,
            column: startColumn
        };
    }
    
    private getPunctuatorType(char: string): TokenType {
        const map: Record<string, TokenType> = {
            '(': TokenType.LPAREN,
            ')': TokenType.RPAREN,
            '[': TokenType.LBRACKET,
            ']': TokenType.RBRACKET,
            '{': TokenType.LBRACE,
            '}': TokenType.RBRACE,
            ',': TokenType.COMMA,
            '.': TokenType.DOT,
            ':': TokenType.COLON
        };
        return map[char] || TokenType.ERROR;
    }
    
    private isDigit(char: string): boolean {
        return char >= '0' && char <= '9';
    }
    
    private isAlpha(char: string): boolean {
        return (char >= 'a' && char <= 'z') || (char >= 'A' && char <= 'Z');
    }
    
    private isOperator(char: string): boolean {
        return '+-*/%=<>!*'.includes(char);
    }
    
    private isPunctuator(char: string): boolean {
        return '()[]{}.,:'.includes(char);
    }
    
    private advance(): void {
        if (this.input[this.pos] === '\n') {
            this.line++;
            this.column = 1;
        } else {
            this.column++;
        }
        this.pos++;
    }
}
