export const constantToken = "1";
export const operatorToken = "e";
export const defaultVariableValue = 1;
export const tokenPattern = /^[a-zA-Z]$/;

/**
 * 変数トークンとして扱えるかを判定します。
 */
export function isVariableToken(symbol: string): boolean {
  return tokenPattern.test(symbol) && symbol.toLowerCase() !== operatorToken;
}
