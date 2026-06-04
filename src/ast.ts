export interface ASTNode {
    type: string;
}

export interface Program extends ASTNode {
    type: 'Program';
    body: Statement[];
}

export interface Statement extends ASTNode {}
export interface Expression extends ASTNode {}

export interface FunctionDeclaration extends Statement {
    type: 'FunctionDeclaration';
    id: Identifier;
    params: Identifier[];
    body: Statement[];
}

export interface PrintStatement extends Statement {
    type: 'PrintStatement';
    argument: Expression;
}

export interface ReturnStatement extends Statement {
    type: 'ReturnStatement';
    argument: Expression | null;
}

export interface IfStatement extends Statement {
    type: 'IfStatement';
    test: Expression;
    consequent: Statement[];
    alternate: Statement[] | IfStatement | null;
}

export interface ForStatement extends Statement {
    type: 'ForStatement';
    left: Identifier;
    right: Expression;
    body: Statement[];
}

export interface WhileStatement extends Statement {
    type: 'WhileStatement';
    test: Expression;
    body: Statement[];
}

export interface ExpressionStatement extends Statement {
    type: 'ExpressionStatement';
    expression: Expression;
}

export interface BlockStatement extends Statement {
    type: 'BlockStatement';
    body: Statement[];
}

export interface Identifier extends Expression {
    type: 'Identifier';
    name: string;
}

export interface Literal extends Expression {
    type: 'Literal';
    value: string | number | boolean | null;
}

export interface CallExpression extends Expression {
    type: 'CallExpression';
    callee: Expression;
    arguments: Expression[];
}

export interface BinaryExpression extends Expression {
    type: 'BinaryExpression';
    operator: string;
    left: Expression;
    right: Expression;
}

export interface AssignmentExpression extends Expression {
    type: 'AssignmentExpression';
    operator: string;
    left: Expression;
    right: Expression;
}

export interface MemberExpression extends Expression {
    type: 'MemberExpression';
    object: Expression;
    property: Expression;
}

export interface ArrayExpression extends Expression {
    type: 'ArrayExpression';
    elements: Expression[];
}
