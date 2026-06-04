export class Generator {
    private indentLevel: number = 0;
    private indentStr: string = '    ';
    private definedVariables: Set<string> = new Set();
    private definedClasses: Set<string> = new Set();
    
    // JavaScript 关键字列表
    private jsKeywords: Set<string> = new Set([
        'break', 'case', 'catch', 'class', 'const', 'continue', 'debugger',
        'default', 'delete', 'do', 'else', 'export', 'extends', 'finally',
        'for', 'function', 'if', 'import', 'in', 'instanceof', 'new', 'return',
        'super', 'switch', 'this', 'throw', 'try', 'typeof', 'var', 'void',
        'while', 'with', 'yield', 'enum', 'implements', 'interface', 'let',
        'package', 'private', 'protected', 'public', 'static', 'await', 'abstract',
        'boolean', 'byte', 'char', 'double', 'final', 'float', 'goto', 'int',
        'long', 'native', 'short', 'synchronized', 'throws', 'transient', 'volatile'
    ]);
    
    // 关键字到安全替代名的映射（优先使用有意义的替代名）
    private keywordReplacements: Map<string, string> = new Map([
        ['function', 'def'],
        ['var', 'var_'],
        ['let', 'let_'],
        ['const', 'const_'],
        ['class', 'class_'],
        ['if', 'if_'],
        ['else', 'else_'],
        ['for', 'for_'],
        ['while', 'while_'],
        ['do', 'do_'],
        ['switch', 'switch_'],
        ['case', 'case_'],
        ['break', 'break_'],
        ['continue', 'continue_'],
        ['return', 'return_'],
        ['try', 'try_'],
        ['catch', 'catch_'],
        ['finally', 'finally_'],
        ['throw', 'throw_'],
        ['new', 'new_'],
        ['this', 'this_'],
        ['typeof', 'typeof_'],
        ['void', 'void_'],
        ['delete', 'delete_'],
        ['in', 'in_'],
        ['instanceof', 'instanceof_'],
        ['yield', 'yield_'],
        ['await', 'await_']
    ]);
    
    // Python 类型到 TypeScript/JavaScript 类型的映射
    private typeMap: Map<string, string> = new Map([
        ['int', 'number'],
        ['float', 'number'],
        ['str', 'string'],
        ['bool', 'boolean'],
        ['None', 'null'],
        ['List', 'Array'],
        ['Dict', 'Object'],
        ['Set', 'Set'],
        ['Tuple', 'Array']
    ]);
    
    // 转义标识符，避免 JavaScript 关键字
    private escapeIdentifier(name: string): string {
        if (this.keywordReplacements.has(name)) {
            return this.keywordReplacements.get(name)!;
        }
        if (this.jsKeywords.has(name)) {
            return name + '_';
        }
        return name;
    }
    
    // 生成类型注解字符串
    private generateTypeAnnotation(type: any): string {
        if (!type) {
            return '';
        }
        
        if (type.type === 'TypeIdentifier') {
            // 替换为对应的 TypeScript/JavaScript 类型
            const mappedType = this.typeMap.get(type.name);
            return mappedType || type.name;
        }
        
        if (type.type === 'GenericType') {
            const baseType = this.generateTypeAnnotation(type.baseType);
            const typeArgs = type.typeArguments.map((arg: any) => this.generateTypeAnnotation(arg)).join(', ');
            
            // 特殊处理 Array<T>
            if (baseType === 'Array') {
                return `Array<${typeArgs}>`;
            }
            
            // 特殊处理 Object 或 Record<K, V>
            if (baseType === 'Object' && type.typeArguments.length === 2) {
                return `Record<${typeArgs}>`;
            }
            
            return `${baseType}<${typeArgs}>`;
        }
        
        return '';
    }
    
    generate(node: any): string {
        switch (node.type) {
            case 'Program':
                return this.generateProgram(node);
            case 'ClassDeclaration':
                return this.generateClassDeclaration(node);
            case 'FunctionDeclaration':
                return this.generateFunctionDeclaration(node);
            case 'PrintStatement':
                return this.generatePrintStatement(node);
            case 'IfStatement':
                return this.generateIfStatement(node);
            case 'ForStatement':
                return this.generateForStatement(node);
            case 'WhileStatement':
                return this.generateWhileStatement(node);
            case 'ReturnStatement':
                return this.generateReturnStatement(node);
            case 'ExpressionStatement':
                return this.generateExpressionStatement(node);
            case 'PassStatement':
                return this.generatePassStatement(node);
            case 'BreakStatement':
                return this.generateBreakStatement(node);
            case 'ContinueStatement':
                return this.generateContinueStatement(node);
            case 'ConditionalExpression':
                return this.generateConditionalExpression(node);
            case 'ArrowFunctionExpression':
                return this.generateArrowFunctionExpression(node);
            case 'CommentStatement':
                return this.generateCommentStatement(node);
            case 'MultilineCommentStatement':
                return this.generateMultilineCommentStatement(node);
            case 'EmptyLineStatement':
                return this.generateEmptyLineStatement(node);
            default:
                throw new Error(`Unknown node type: ${node.type}`);
        }
    }
    
    private generateProgram(program: any): string {
        const parts: string[] = [];
        for (const stmt of program.body) {
            parts.push(this.generate(stmt));
        }
        return parts.join('\n');
    }
    
    private generateClassDeclaration(clazz: any): string {
        const className = this.escapeIdentifier(clazz.id.name);
        
        // 记录类名，用于后续生成 new 关键字
        this.definedClasses.add(clazz.id.name); // 记录原始名称用于匹配
        
        const hasSuperClass = !!clazz.superClass;
        const superClass = hasSuperClass ? ` extends ${this.escapeIdentifier(clazz.superClass.name)}` : '';
        
        this.indentLevel++;
        const bodyParts: string[] = [];
        
        for (const member of clazz.body) {
            if (member.type === 'FunctionDeclaration') {
                // 处理类方法
                const methodName = member.id.name;
                
                // 移除第一个参数 self（如果存在）
                const params = member.params.slice(1).map((p: any) => this.escapeIdentifier(p.name)).join(', ');
                
                // 特殊处理 __init__ 转换为 constructor
                const jsMethodName = methodName === '__init__' ? 'constructor' : this.escapeIdentifier(methodName);
                
                // 处理方法体
                this.indentLevel++;
                let methodBodyParts: string[] = [];
                
                for (const stmt of member.body) {
                    let generated = this.generate(stmt);
                    // 将 self 替换为 this
                    generated = generated.replace(/\bself\b/g, 'this');
                    methodBodyParts.push(this.indent() + generated);
                }
                
                const methodBody = methodBodyParts.join('\n');
                this.indentLevel--;
                
                bodyParts.push(`${this.indent()}${jsMethodName}(${params}) {\n${methodBody}\n${this.indent()}}`);
            } else if (member.type === 'ExpressionStatement' && 
                      member.expression.type === 'AssignmentExpression' &&
                      member.expression.left.type === 'Identifier') {
                // 处理类属性
                const propName = this.escapeIdentifier(member.expression.left.name);
                const propValue = this.generateExpression(member.expression.right);
                bodyParts.push(`${this.indent()}${propName} = ${propValue};`);
            }
        }
        
        const body = bodyParts.join('\n');
        this.indentLevel--;
        
        return `class ${className}${superClass} {\n${body}\n${this.indent()}}`;
    }
    
    private generateFunctionDeclaration(fn: any): string {
        const fnName = this.escapeIdentifier(fn.id.name);
        
        // 处理参数（忽略类型注解，只保留参数名）
        const params = fn.params.map((p: any) => this.escapeIdentifier(p.name.name)).join(', ');
        
        this.indentLevel++;
        const body = fn.body.map((stmt: any) => this.indent() + this.generate(stmt)).join('\n');
        this.indentLevel--;
        
        // 检查是否是 async 函数
        const asyncPrefix = fn.isAsync ? 'async ' : '';
        return `${asyncPrefix}function ${fnName}(${params}) {\n${body}\n${this.indent()}}`;
    }
    
    private generatePrintStatement(stmt: any): string {
        // 支持多个参数
        if (stmt.args) {
            const args = stmt.args.map((a: any) => this.generateExpression(a));
            return `console.log(${args.join(', ')});`;
        }
        // 向后兼容旧的单个参数格式
        return `console.log(${this.generateExpression(stmt.argument)});`;
    }
    
    private generateIfStatement(stmt: any): string {
        // Strip outer parentheses if the expression already has them (e.g., from BinaryExpression)
        // to avoid generating double parentheses like `if ((x === null))`
        const testCode = this.generateExpression(stmt.test);
        const testExpr = testCode.startsWith('(') && testCode.endsWith(')') ? testCode.slice(1, -1) : testCode;
        let result = `if (${testExpr}) {\n`;
        this.indentLevel++;
        for (const s of stmt.consequent) {
            result += this.indent() + this.generate(s) + '\n';
        }
        this.indentLevel--;
        result += this.indent() + '}';
        
        if (stmt.alternate) {
            if (Array.isArray(stmt.alternate)) {
                result += ' else {\n';
                this.indentLevel++;
                for (const s of stmt.alternate) {
                    result += this.indent() + this.generate(s) + '\n';
                }
                this.indentLevel--;
                result += this.indent() + '}';
            } else if (stmt.alternate.type === 'IfStatement') {
                result += ' else ' + this.generateIfStatement(stmt.alternate);
            }
        }
        
        return result;
    }
    
    private generateForStatement(stmt: any): string {
        const iterable = this.generateExpression(stmt.right);
        const varName = this.escapeIdentifier(stmt.left.name);
        let result = `for (const ${varName} of ${iterable}) {\n`;
        this.indentLevel++;
        for (const s of stmt.body) {
            result += this.indent() + this.generate(s) + '\n';
        }
        this.indentLevel--;
        result += this.indent() + '}';
        return result;
    }
    
    private generateWhileStatement(stmt: any): string {
        const test = this.generateExpression(stmt.test);
        let result = `while (${test}) {\n`;
        this.indentLevel++;
        for (const s of stmt.body) {
            result += this.indent() + this.generate(s) + '\n';
        }
        this.indentLevel--;
        result += this.indent() + '}';
        return result;
    }
    
    private generateReturnStatement(stmt: any): string {
        if (stmt.argument) {
            return `return ${this.generateExpression(stmt.argument)};`;
        }
        return 'return;';
    }
    
    private generateExpressionStatement(stmt: any): string {
        const expr = stmt.expression;
        
        // 检查是否是多变量赋值
        if (expr.type === 'MultiAssignmentExpression') {
            const leftVars = expr.left.map((v: any) => this.escapeIdentifier(v.name));
            const originalLeftVars = expr.left.map((v: any) => v.name);
            const rightExprs = expr.right.map((e: any) => this.generateExpression(e));
            
            // 检查是否有变量是首次定义
            let hasNewVar = false;
            for (const varName of originalLeftVars) {
                if (!this.definedVariables.has(varName)) {
                    hasNewVar = true;
                    break;
                }
            }
            
            if (hasNewVar) {
                // 有新变量，使用 let 声明
                for (const varName of originalLeftVars) {
                    if (!this.definedVariables.has(varName)) {
                        this.definedVariables.add(varName);
                    }
                }
                return `let [${leftVars.join(', ')}] = [${rightExprs.join(', ')}];`;
            } else {
                // 都是已有变量，直接赋值
                return `[${leftVars.join(', ')}] = [${rightExprs.join(', ')}];`;
            }
        }
        
        // 检查是否是变量定义（赋值表达式且左边是标识符）
        if (expr.type === 'AssignmentExpression' && expr.left.type === 'Identifier') {
            const originalVarName = expr.left.name;
            const varName = this.escapeIdentifier(originalVarName);
            
            if (!this.definedVariables.has(originalVarName)) {
                // 这是变量定义，生成 let
                this.definedVariables.add(originalVarName);
                return `let ${varName} = ${this.generateExpression(expr.right)};`;
            }
        }
        
        return this.generateExpression(expr) + ';';
    }
    
    private generatePassStatement(stmt: any): string {
        return '// pass';
    }
    
    private generateCommentStatement(stmt: any): string {
        return `//${stmt.value}`;
    }
    
    private generateMultilineCommentStatement(stmt: any): string {
        return `/*${stmt.value}*/`;
    }
    
    private generateEmptyLineStatement(stmt: any): string {
        return stmt.value;
    }
    
    private generateBreakStatement(stmt: any): string {
        return 'break;';
    }
    
    private generateContinueStatement(stmt: any): string {
        return 'continue;';
    }
    
    private generateConditionalExpression(expr: any): string {
        const test = this.generateExpression(expr.test);
        const consequent = this.generateExpression(expr.consequent);
        const alternate = this.generateExpression(expr.alternate);
        return `${test} ? ${consequent} : ${alternate}`;
    }
    
    private generateArrowFunctionExpression(expr: any): string {
        const params = expr.params.map((p: any) => this.escapeIdentifier(p.name)).join(', ');
        const body = this.generateExpression(expr.body);
        
        if (expr.params.length === 1) {
            return `(${params}) => ${body}`;
        }
        
        return `(${params}) => ${body}`;
    }
    
    private generateExpression(expr: any): string {
        switch (expr.type) {
            case 'Literal':
                return this.generateLiteral(expr);
            case 'Identifier':
                return this.generateIdentifier(expr);
            case 'BinaryExpression':
                return this.generateBinaryExpression(expr);
            case 'AssignmentExpression':
                return this.generateAssignmentExpression(expr);
            case 'CallExpression':
                return this.generateCallExpression(expr);
            case 'MemberExpression':
                return this.generateMemberExpression(expr);
            case 'ArrayExpression':
                return this.generateArrayExpression(expr);
            case 'ObjectExpression':
                return this.generateObjectExpression(expr);
            case 'ConditionalExpression':
                return this.generateConditionalExpression(expr);
            case 'ArrowFunctionExpression':
                return this.generateArrowFunctionExpression(expr);
            case 'AwaitExpression':
                return `await ${this.generateExpression(expr.argument)}`;
            default:
                throw new Error(`Unknown expression type: ${expr.type}`);
        }
    }
    
    private generateLiteral(lit: any): string {
        if (lit.value === null) {
            return 'null';
        }
        if (typeof lit.value === 'string') {
            return JSON.stringify(lit.value);
        }
        return String(lit.value);
    }
    
    private generateIdentifier(id: any): string {
        return this.escapeIdentifier(id.name);
    }
    
    private generateBinaryExpression(expr: any): string {
        const left = this.generateExpression(expr.left);
        const right = this.generateExpression(expr.right);
        
        // 处理一元运算符
        if (expr.operator === '!') {
            return `!${right}`;
        }
        
        // 处理幂运算符
        if (expr.operator === '**') {
            return `(${left} ** ${right})`;
        }
        
        return `(${left} ${expr.operator} ${right})`;
    }
    
    private generateAssignmentExpression(expr: any): string {
        const left = this.generateExpression(expr.left);
        const right = this.generateExpression(expr.right);
        return `${left} ${expr.operator} ${right}`;
    }
    
    private generateCallExpression(expr: any): string {
        const callee = this.generateExpression(expr.callee);
        const args = expr.arguments.map((arg: any) => this.generateExpression(arg)).join(', ');
        
        // 检查是否是类实例化
        if (expr.callee.type === 'Identifier' && this.definedClasses.has(expr.callee.name)) {
            return `new ${callee}(${args})`;
        }
        
        return `${callee}(${args})`;
    }
    
    private generateMemberExpression(expr: any): string {
        const obj = this.generateExpression(expr.object);
        if (expr.property.type === 'Identifier') {
            return `${obj}.${expr.property.name}`;
        }
        const prop = this.generateExpression(expr.property);
        return `${obj}[${prop}]`;
    }
    
    private generateArrayExpression(expr: any): string {
        const elements = expr.elements.map((el: any) => this.generateExpression(el)).join(', ');
        return `[${elements}]`;
    }
    
    private generateObjectExpression(expr: any): string {
        const properties = expr.properties.map((prop: any) => {
            const key = prop.key.type === 'Literal' ? 
                (typeof prop.key.value === 'string' && /^[a-zA-Z_$][a-zA-Z0-9_$]*$/.test(prop.key.value) 
                    ? prop.key.value 
                    : JSON.stringify(prop.key.value))
                : this.generateExpression(prop.key);
            const value = this.generateExpression(prop.value);
            return `${key}: ${value}`;
        }).join(', ');
        return `{${properties}}`;
    }
    
    private indent(): string {
        return this.indentStr.repeat(this.indentLevel);
    }
}
