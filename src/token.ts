export enum TokenType {
    NUMBER = 'NUMBER',
    STRING = 'STRING',
    IDENTIFIER = 'IDENTIFIER',
    INDENT = 'INDENT',
    DEDENT = 'DEDENT',
    NEWLINE = 'NEWLINE',
    EMPTY_LINE = 'EMPTY_LINE',
    
    DEF = 'DEF',
    CLASS = 'CLASS',
    IF = 'IF',
    ELIF = 'ELIF',
    ELSE = 'ELSE',
    FOR = 'FOR',
    WHILE = 'WHILE',
    RETURN = 'RETURN',
    PRINT = 'PRINT',
    IN = 'IN',
    AND = 'AND',
    OR = 'OR',
    NOT = 'NOT',
    TRUE = 'TRUE',
    FALSE = 'FALSE',
    NONE = 'NONE',
    
    PLUS = 'PLUS',
    MINUS = 'MINUS',
    STAR = 'STAR',
    SLASH = 'SLASH',
    PERCENT = 'PERCENT',
    POW = 'POW',
    
    EQ = 'EQ',
    PLUSEQ = 'PLUSEQ',
    MINUSEQ = 'MINUSEQ',
    STAREQ = 'STAREQ',
    SLASHEQ = 'SLASHEQ',
    PERCENTEQ = 'PERCENTEQ',
    POWEQ = 'POWEQ',
    EQEQ = 'EQEQ',
    NOTEQ = 'NOTEQ',
    LT = 'LT',
    GT = 'GT',
    LTE = 'LTE',
    GTE = 'GTE',
    
    LPAREN = 'LPAREN',
    RPAREN = 'RPAREN',
    LBRACKET = 'LBRACKET',
    RBRACKET = 'RBRACKET',
    LBRACE = 'LBRACE',
    RBRACE = 'RBRACE',
    COMMA = 'COMMA',
    DOT = 'DOT',
    COLON = 'COLON',
    
    // 新增的 Token 类型
    PASS = 'PASS',
    BREAK = 'BREAK',
    CONTINUE = 'CONTINUE',
    LAMBDA = 'LAMBDA',
    IS = 'IS',
    IS_NOT = 'IS_NOT',
    ARROW = 'ARROW',
    COMMENT = 'COMMENT',
    MULTILINE_COMMENT = 'MULTILINE_COMMENT',
    ASYNC = 'ASYNC',
    AWAIT = 'AWAIT',
    
    EOF = 'EOF',
    ERROR = 'ERROR'
}

export interface Token {
    type: TokenType;
    value: string | number | boolean | null;
    line: number;
    column: number;
}
