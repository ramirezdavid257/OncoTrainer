import stylelint from 'stylelint';

const ruleName = 'clinical/color-no-hex';
const messages = stylelint.utils.ruleMessages(ruleName, {
  rejected: (hex) => `Colores hexadecimales literales no permitidos: "${hex}". Usa variables de tokens.css.`
});

const plugin = stylelint.createPlugin(ruleName, (enabled) => {
  return (root, result) => {
    if (!enabled) return;
    root.walkDecls((decl) => {
      const hexMatch = decl.value.match(/#[0-9a-fA-F]{3,8}\b/);
      if (hexMatch) {
        stylelint.utils.report({
          message: messages.rejected(hexMatch[0]),
          node: decl,
          result,
          ruleName
        });
      }
    });
  };
});

export default plugin;
export { ruleName, messages };
