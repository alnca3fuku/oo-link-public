import { dirname } from "path"
import { fileURLToPath } from "url"
import { FlatCompat } from "@eslint/eslintrc"

const __filename = fileURLToPath(import.meta.url)
const __dirname = dirname(__filename)

const compat = new FlatCompat({
  baseDirectory: __dirname,
})

const eslintConfig = [
  ...compat.extends("next/core-web-vitals", "next/typescript"),
  {
    rules: {
      "no-console": "warn",
      "prefer-const": "error",
      "no-var": "error",
      "no-undef": "error",
      "eqeqeq": ["error", "always"],
      // "indent": ["error", 2],
      "indent": "off",
      "quotes": ["off"],
      "semi": ["error", "never", { "beforeStatementContinuationChars": "always" }],
      "consistent-return": "error",
    },
  },
]

export default eslintConfig
