import { Token, TokenType } from './token.js';

export class Parser {
    private tokens: Token[] = [];
    private pos: number = 0;
    
    constructor(tokens: Token[]) {
        this.tokens = tokens;
    }
    
    parse(): any {
        const body: any[] = [];
        
        while (!this.isEnd()) {
            this.skipNewlines();
            if (this.isEnd()) {
                break;
            }
            
            // 处理注释
            if (this.check(TokenType.COMMENT)) {
                body.push({ type: 'CommentStatement', value: this.peek().value });
                this.advance();
                continue;
            }
            
            if (this.check(TokenType.MULTILINE_COMMENT)) {
                body.push({ type: 'MultilineCommentStatement', value: this.peek().value });
                this.advance();
                continue;
            }
            
            try {
                const stmt = this.parseStatement();
                if (stmt) {
                    body.push(stmt);
                }
            } catch (err: unknown) {
                // 解析失败时，跳过到下一条语句
                const message = err instanceof Error ? err.message : String(err);
                console.warn(`⚠️  解析语句时出错: ${message}，正在跳过...`);
                // 快速跳过当前行
                while (!this.isEnd() && !this.check(TokenType.NEWLINE)) {
                    this.advance();
                }
                this.skipNewlines();
            }
        }
        
        return { type: 'Program', body };
    }
    
    private skipNewlines(): void {
        while (!this.isEnd() && this.check(TokenType.NEWLINE)) {
            this.advance();
        }
    }
    
    private parseStatement(): any {
        if (this.match(TokenType.CLASS)) {
            return this.parseClassDeclaration();
        }
        
        // 支持 async def
        if (this.match(TokenType.ASYNC)) {
            if (this.match(TokenType.DEF)) {
                const fn = this.parseFunctionDeclaration();
                fn.isAsync = true;
                return fn;
            }
        }
        
        if (this.match(TokenType.DEF)) {
            return this.parseFunctionDeclaration();
        }
        
        if (this.match(TokenType.PRINT)) {
            return this.parsePrintStatement();
        }
        
        if (this.match(TokenType.IF)) {
            return this.parseIfStatement();
        }
        
        if (this.match(TokenType.FOR)) {
            return this.parseForStatement();
        }
        
        if (this.match(TokenType.WHILE)) {
            return this.parseWhileStatement();
        }
        
        if (this.match(TokenType.RETURN)) {
            const argument = this.check(TokenType.NEWLINE) ? null : this.parseExpression();
            this.skipNewlines();
            return { type: 'ReturnStatement', argument };
        }
        
        if (this.match(TokenType.PASS)) {
            this.skipNewlines();
            return { type: 'PassStatement' };
        }
        
        if (this.match(TokenType.BREAK)) {
            this.skipNewlines();
            return { type: 'BreakStatement' };
        }
        
        if (this.match(TokenType.CONTINUE)) {
            this.skipNewlines();
            return { type: 'ContinueStatement' };
        }
        
        // 先预览接下来几个 token，判断是不是多变量赋值
        const isMultiAssignment = this.isMultiAssignment();
        
        if (isMultiAssignment) {
            return this.parseMultiAssignment();
        }
        
        // 普通表达式或单个变量赋值
        const expr = this.parseExpression();
        if (this.match(TokenType.EQ, TokenType.PLUSEQ, TokenType.MINUSEQ, TokenType.STAREQ, TokenType.SLASHEQ, TokenType.PERCENTEQ, TokenType.POWEQ)) {
            const operator = this.previous().value as string;
            const right = this.parseExpression();
            this.skipNewlines();
            return {
                type: 'ExpressionStatement',
                expression: {
                    type: 'AssignmentExpression',
                    operator,
                    left: expr,
                    right
                }
            };
        }
        
        this.skipNewlines();
        return { type: 'ExpressionStatement', expression: expr };
    }
    
    private isMultiAssignment(): boolean {
        // 检查是否是多变量赋值模式 (a,b = 1,2)
        let i = 0;
        let hasComma = false;
        let hasId = false;
        // 检测: identifier, comma, identifier, eq...
        while (this.pos + i < this.tokens.length) {
            const token = this.tokens[this.pos + i];
            if (token.type === TokenType.NEWLINE) break;
            
            if (token.type === TokenType.IDENTIFIER) hasId = true;
            if (token.type === TokenType.COMMA) hasComma = true;
            
            if (token.type === TokenType.EQ && hasId && hasComma) {
                return true;
            }
            i++;
        }
        return false;
    }
    
    private parseMultiAssignment(): any {
        const leftVars: any[] = [];
        
        // 解析左侧变量列表
        while (true) {
            if (this.check(TokenType.IDENTIFIER)) {
                const id = this.consume(TokenType.IDENTIFIER, "Expect identifier in assignment");
                leftVars.push(id);
            }
            
            if (!this.match(TokenType.COMMA)) break;
        }
        
        this.consume(TokenType.EQ, "Expect = in multiple assignment");
        
        // 解析右侧表达式列表
        const rightExprs: any[] = [];
        while (true) {
            rightExprs.push(this.parseExpression());
            
            if (!this.match(TokenType.COMMA)) break;
        }
        
        this.skipNewlines();
        return {
            type: 'ExpressionStatement',
            expression: {
                type: 'MultiAssignmentExpression',
                operator: '=',
                left: leftVars,
                right: rightExprs
            }
        };
    }
    
    private parseClassDeclaration(): any {
        const name = this.consume(TokenType.IDENTIFIER, "Expect class name");
        
        // 处理继承
        let superClass = null;
        if (this.match(TokenType.LPAREN)) {
            superClass = this.consume(TokenType.IDENTIFIER, "Expect superclass name");
            this.consume(TokenType.RPAREN, "Expect ')' after superclass");
        }
        
        this.consume(TokenType.COLON, "Expect ':' after class definition");
        
        const body: any[] = [];
        
        // 跳过换行和注释（冒号后）
        while (!this.isEnd() && (this.check(TokenType.NEWLINE) || this.check(TokenType.COMMENT) || this.check(TokenType.MULTILINE_COMMENT))) {
            this.advance();
        }
        
        this.consume(TokenType.INDENT, "Expect indentation after class declaration");
        
        while (!this.check(TokenType.DEDENT) && !this.isEnd()) {
            // 跳过换行、注释
            while (!this.isEnd() && (this.check(TokenType.NEWLINE) || this.check(TokenType.COMMENT) || this.check(TokenType.MULTILINE_COMMENT))) {
                this.advance();
            }
            
            if (this.check(TokenType.DEDENT) || this.isEnd()) {
                break;
            }
            
            const stmt = this.parseStatement();
            if (stmt) body.push(stmt);
        }
        
        if (this.check(TokenType.DEDENT)) {
            this.advance();
        }
        
        // 跳过换行和注释
        while (!this.isEnd() && (this.check(TokenType.NEWLINE) || this.check(TokenType.COMMENT) || this.check(TokenType.MULTILINE_COMMENT))) {
            this.advance();
        }
        
        return {
            type: 'ClassDeclaration',
            id: name,
            superClass,
            body
        };
    }
    
    private parseFunctionDeclaration(): any {
        const name = this.consume(TokenType.IDENTIFIER, "Expect function name");
        this.consume(TokenType.LPAREN, "Expect '(' after function name");
        
        const params: any[] = [];
        if (!this.check(TokenType.RPAREN)) {
            do {
                if (params.length >= 255) {
                    this.error(this.peek(), "Can't have more than 255 parameters");
                }
                const paramName = this.consume(TokenType.IDENTIFIER, "Expect parameter name");
                let paramType = null;
                // 检查是否有类型注解 : type
                if (this.match(TokenType.COLON)) {
                    paramType = this.parseTypeAnnotation();
                }
                params.push({
                    type: 'Parameter',
                    name: paramName,
                    typeAnnotation: paramType
                });
            } while (this.match(TokenType.COMMA));
        }
        this.consume(TokenType.RPAREN, "Expect ')' after parameters");
        
        let returnType = null;
        // 检查是否有返回值类型注解 -> type
        if (this.match(TokenType.ARROW)) {
            returnType = this.parseTypeAnnotation();
        }
        
        this.consume(TokenType.COLON, "Expect ':' after function parameters");
        
        const body: any[] = [];
        
        // 跳过换行和注释（冒号后）
        while (!this.isEnd() && (this.check(TokenType.NEWLINE) || this.check(TokenType.COMMENT) || this.check(TokenType.MULTILINE_COMMENT))) {
            this.advance();
        }
        
        this.consume(TokenType.INDENT, "Expect indentation after function declaration");
        
        while (!this.check(TokenType.DEDENT) && !this.isEnd()) {
            // 跳过换行、注释
            while (!this.isEnd() && (this.check(TokenType.NEWLINE) || this.check(TokenType.COMMENT) || this.check(TokenType.MULTILINE_COMMENT))) {
                this.advance();
            }
            
            if (this.check(TokenType.DEDENT) || this.isEnd()) {
                break;
            }
            
            const stmt = this.parseStatement();
            if (stmt) body.push(stmt);
        }
        
        if (this.check(TokenType.DEDENT)) {
            this.advance();
        }
        
        // 跳过换行和注释
        while (!this.isEnd() && (this.check(TokenType.NEWLINE) || this.check(TokenType.COMMENT) || this.check(TokenType.MULTILINE_COMMENT))) {
            this.advance();
        }
        
        return {
            type: 'FunctionDeclaration',
            id: name,
            params,
            returnType,
            body
        };
    }
    
    private parseTypeAnnotation(): any {
        // 解析类型注解，支持简单类型如 int、str，以及泛型如 List[int]、Dict[str, int]
        let baseType: any;
        
        if (this.match(TokenType.IDENTIFIER)) {
            baseType = {
                type: 'TypeIdentifier',
                name: this.previous().value as string
            };
        } else {
            return null;
        }
        
        // 检查是否是泛型类型，如 List[int]
        if (this.match(TokenType.LBRACKET)) {
            const typeArguments: any[] = [];
            
            if (!this.check(TokenType.RBRACKET)) {
                do {
                    typeArguments.push(this.parseTypeAnnotation());
                } while (this.match(TokenType.COMMA));
            }
            
            this.consume(TokenType.RBRACKET, "Expect ']' after type arguments");
            
            return {
                type: 'GenericType',
                baseType,
                typeArguments
            };
        }
        
        return baseType;
    }
    
    private parsePrintStatement(): any {
        this.consume(TokenType.LPAREN, "Expect '(' after print");
        const args: any[] = [];
        if (!this.check(TokenType.RPAREN)) {
            do {
                args.push(this.parseExpression());
            } while (this.match(TokenType.COMMA));
        }
        this.consume(TokenType.RPAREN, "Expect ')' after print arguments");
        this.skipNewlines();
        return { type: 'PrintStatement', args };
    }
    
    private parseIfStatement(): any {
        const test = this.parseExpression();
        this.consume(TokenType.COLON, "Expect ':' after if condition");
        
        this.skipNewlines();
        this.consume(TokenType.INDENT, "Expect indentation after if");
        
        const consequent: any[] = [];
        while (!this.check(TokenType.DEDENT) && !this.isEnd()) {
            this.skipNewlines();
            const stmt = this.parseStatement();
            if (stmt) consequent.push(stmt);
        }
        
        if (this.check(TokenType.DEDENT)) {
            this.advance();
        }
        
        this.skipNewlines();
        
        let alternate: any[] | any | null = null;
        
        if (this.match(TokenType.ELIF)) {
            alternate = this.parseIfStatement();
        } else if (this.match(TokenType.ELSE)) {
            this.consume(TokenType.COLON, "Expect ':' after else");
            this.skipNewlines();
            this.consume(TokenType.INDENT, "Expect indentation after else");
            
            const elseBody: any[] = [];
            while (!this.check(TokenType.DEDENT) && !this.isEnd()) {
                this.skipNewlines();
                const stmt = this.parseStatement();
                if (stmt) elseBody.push(stmt);
            }
            
            if (this.check(TokenType.DEDENT)) {
                this.advance();
            }
            
            this.skipNewlines();
            
            alternate = elseBody;
        }
        
        return { type: 'IfStatement', test, consequent, alternate };
    }
    
    private parseForStatement(): any {
        const left = this.consume(TokenType.IDENTIFIER, "Expect variable name after for");
        this.consume(TokenType.IN, "Expect 'in' after for variable");
        const right = this.parseExpression();
        this.consume(TokenType.COLON, "Expect ':' after for");
        
        this.skipNewlines();
        this.consume(TokenType.INDENT, "Expect indentation after for");
        
        const body: any[] = [];
        while (!this.check(TokenType.DEDENT) && !this.isEnd()) {
            this.skipNewlines();
            const stmt = this.parseStatement();
            if (stmt) body.push(stmt);
        }
        
        if (this.check(TokenType.DEDENT)) {
            this.advance();
        }
        
        this.skipNewlines();
        
        return { type: 'ForStatement', left, right, body };
    }
    
    private parseWhileStatement(): any {
        const test = this.parseExpression();
        this.consume(TokenType.COLON, "Expect ':' after while");
        
        this.skipNewlines();
        this.consume(TokenType.INDENT, "Expect indentation after while");
        
        const body: any[] = [];
        while (!this.check(TokenType.DEDENT) && !this.isEnd()) {
            this.skipNewlines();
            const stmt = this.parseStatement();
            if (stmt) body.push(stmt);
        }
        
        if (this.check(TokenType.DEDENT)) {
            this.advance();
        }
        
        this.skipNewlines();
        
        return { type: 'WhileStatement', test, body };
    }
    
    private parseExpression(): any {
        return this.parseTernary();
    }
    
    private parseTernary(): any {
        const expr = this.parseOr();
        
        // Python 风格的三元运算符: x if condition else y
        if (this.match(TokenType.IF)) {
            const test = this.parseOr();
            this.consume(TokenType.ELSE, "Expect 'else' after ternary expression");
            const alternate = this.parseTernary();
            return { type: 'ConditionalExpression', test, consequent: expr, alternate };
        }
        
        return expr;
    }
    
    private parseOr(): any {
        let expr = this.parseAnd();
        
        while (this.match(TokenType.OR)) {
            const operator = '||';
            const right = this.parseAnd();
            expr = { type: 'BinaryExpression', operator, left: expr, right };
        }
        
        return expr;
    }
    
    private parseAnd(): any {
        let expr = this.parseIs();
        
        while (this.match(TokenType.AND)) {
            const operator = '&&';
            const right = this.parseIs();
            expr = { type: 'BinaryExpression', operator, left: expr, right };
        }
        
        return expr;
    }
    
    private parseIs(): any {
        let expr = this.parseEquality();
        
        // 处理 is 和 is not
        if (this.match(TokenType.IS)) {
            // 检查 "not" 关键字
            if (this.match(TokenType.NOT)) {
                const right = this.parseEquality();
                expr = { type: 'BinaryExpression', operator: '!==', left: expr, right };
            } else {
                const right = this.parseEquality();
                expr = { type: 'BinaryExpression', operator: '===', left: expr, right };
            }
        }
        
        return expr;
    }
    
    private parseEquality(): any {
        let expr = this.parseComparison();
        
        while (this.match(TokenType.EQEQ, TokenType.NOTEQ)) {
            const operator = this.previous().value as string === '!=' ? '!==' : '===';
            const right = this.parseComparison();
            expr = { type: 'BinaryExpression', operator, left: expr, right };
        }
        
        return expr;
    }
    
    private parseComparison(): any {
        let expr = this.parseTerm();
        
        while (this.match(TokenType.LT, TokenType.LTE, TokenType.GT, TokenType.GTE)) {
            const operator = this.previous().value as string;
            const right = this.parseTerm();
            expr = { type: 'BinaryExpression', operator, left: expr, right };
        }
        
        return expr;
    }
    
    private parseTerm(): any {
        let expr = this.parseFactor();
        
        while (this.match(TokenType.PLUS, TokenType.MINUS)) {
            const operator = this.previous().value as string;
            const right = this.parseFactor();
            expr = { type: 'BinaryExpression', operator, left: expr, right };
        }
        
        return expr;
    }
    
    private parseFactor(): any {
        let expr = this.parseUnary();
        
        while (this.match(TokenType.STAR, TokenType.SLASH, TokenType.PERCENT)) {
            const operator = this.previous().value as string;
            const right = this.parseUnary();
            expr = { type: 'BinaryExpression', operator, left: expr, right };
        }
        
        return expr;
    }
    
    private parseUnary(): any {
        if (this.match(TokenType.AWAIT)) {
            const argument = this.parseUnary();
            return { type: 'AwaitExpression', argument };
        }
        
        if (this.match(TokenType.MINUS, TokenType.NOT)) {
            const operator = this.previous().value as string;
            const right = this.parseUnary();
            return { type: 'BinaryExpression', operator: operator === 'not' ? '!' : operator, left: { type: 'Literal', value: 0 }, right };
        }
        
        return this.parsePower();
    }
    
    private parsePower(): any {
        let expr = this.parseCall();
        
        while (this.match(TokenType.POW)) {
            const operator = '**';
            const right = this.parseUnary();
            expr = { type: 'BinaryExpression', operator, left: expr, right };
        }
        
        return expr;
    }
    
    private parseCall(): any {
        let expr = this.parsePrimary();
        
        while (true) {
            if (this.match(TokenType.LPAREN)) {
                expr = this.finishCall(expr);
            } else if (this.match(TokenType.DOT)) {
                const property = this.consume(TokenType.IDENTIFIER, "Expect property name after '.'");
                expr = { type: 'MemberExpression', object: expr, property };
            } else if (this.match(TokenType.LBRACKET)) {
                const property = this.parseExpression();
                this.consume(TokenType.RBRACKET, "Expect ']' after index");
                expr = { type: 'MemberExpression', object: expr, property };
            } else {
                break;
            }
        }
        
        return expr;
    }
    
    private finishCall(callee: any): any {
        const args: any[] = [];
        
        if (!this.check(TokenType.RPAREN)) {
            do {
                if (args.length >= 255) {
                    this.error(this.peek(), "Can't have more than 255 arguments");
                }
                args.push(this.parseExpression());
            } while (this.match(TokenType.COMMA));
        }
        
        this.consume(TokenType.RPAREN, "Expect ')' after arguments");
        
        return { type: 'CallExpression', callee, arguments: args };
    }
    
    private parsePrimary(): any {
        if (this.match(TokenType.TRUE)) return { type: 'Literal', value: true };
        if (this.match(TokenType.FALSE)) return { type: 'Literal', value: false };
        if (this.match(TokenType.NONE)) return { type: 'Literal', value: null };
        
        if (this.match(TokenType.NUMBER, TokenType.STRING)) {
            return { type: 'Literal', value: this.previous().value };
        }
        
        if (this.match(TokenType.IDENTIFIER)) {
            return { type: 'Identifier', name: this.previous().value as string };
        }
        
        if (this.match(TokenType.LBRACKET)) {
            const elements: any[] = [];
            if (!this.check(TokenType.RBRACKET)) {
                do {
                    elements.push(this.parseExpression());
                } while (this.match(TokenType.COMMA));
            }
            this.consume(TokenType.RBRACKET, "Expect ']' after array elements");
            return { type: 'ArrayExpression', elements };
        }
        
        // 解析对象字面量（字典）
        if (this.match(TokenType.LBRACE)) {
            const properties: any[] = [];
            if (!this.check(TokenType.RBRACE)) {
                do {
                    // 键可以是标识符或字符串
                    let key: any;
                    if (this.check(TokenType.IDENTIFIER)) {
                        const token = this.advance();
                        key = { type: 'Literal', value: token.value as string };
                    } else if (this.check(TokenType.STRING)) {
                        const token = this.advance();
                        key = { type: 'Literal', value: token.value as string };
                    } else {
                        throw this.error(this.peek(), "Expect property key");
                    }
                    
                    this.consume(TokenType.COLON, "Expect ':' after property key");
                    const value = this.parseExpression();
                    
                    properties.push({
                        type: 'Property',
                        key,
                        value,
                        shorthand: false
                    });
                } while (this.match(TokenType.COMMA));
            }
            this.consume(TokenType.RBRACE, "Expect '}' after object properties");
            return { type: 'ObjectExpression', properties };
        }
        
        if (this.match(TokenType.LPAREN)) {
            const expr = this.parseExpression();
            this.consume(TokenType.RPAREN, "Expect ')' after expression");
            return expr;
        }
        
        if (this.match(TokenType.LAMBDA)) {
            return this.parseLambda();
        }
        
        throw this.error(this.peek(), "Expect expression");
    }
    
    private parseLambda(): any {
        // lambda x: x * 2
        const params: any[] = [];
        
        if (!this.check(TokenType.COLON)) {
            do {
                if (this.check(TokenType.IDENTIFIER)) {
                    params.push(this.consume(TokenType.IDENTIFIER, "Expect parameter name"));
                }
            } while (this.match(TokenType.COMMA));
        }
        
        this.consume(TokenType.COLON, "Expect ':' after lambda parameters");
        const body = this.parseExpression();
        
        return {
            type: 'ArrowFunctionExpression',
            params,
            body
        };
    }
    
    private match(...types: TokenType[]): boolean {
        for (const type of types) {
            if (this.check(type)) {
                this.advance();
                return true;
            }
        }
        return false;
    }
    
    private consume(type: TokenType, message: string): any {
        if (this.check(type)) {
            const token = this.advance();
            if (type === TokenType.IDENTIFIER) {
                return { type: 'Identifier', name: token.value as string };
            }
            return { type: 'Identifier', name: '' };
        }
        throw this.error(this.peek(), message);
    }
    
    private check(type: TokenType): boolean {
        if (this.isEnd()) return false;
        return this.peek().type === type;
    }
    
    private advance(): Token {
        if (!this.isEnd()) this.pos++;
        return this.previous();
    }
    
    private isEnd(): boolean {
        return this.peek().type === TokenType.EOF;
    }
    
    private peek(): Token {
        return this.tokens[this.pos];
    }
    
    private previous(): Token {
        return this.tokens[this.pos - 1];
    }
    
    private error(token: Token, message: string): Error {
        return new Error(`Parser error at line ${token.line}, column ${token.column}: ${message}`);
    }
}
