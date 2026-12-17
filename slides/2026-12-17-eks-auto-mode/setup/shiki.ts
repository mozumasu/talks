import type { ShikiSetupReturn } from '@slidev/types'
import { defineShikiSetup } from '@slidev/types'

// 行末の `# [!code ++]` と `# [!code --]` を消し、その行に diff add / diff remove のクラスを付ける。
// 言語のハイライトを残したまま、足した行と消した行に色を付けるため。色は style.css で付ける。
// themes はテーマ側が持つ。Slidev は langs 以外を後勝ちでマージするので、ここでは transformers だけを返す
const marker = /\s*# \[!code (\+\+|--)\]\s*$/

export default defineShikiSetup((): ShikiSetupReturn => ({
  transformers: [
    {
      name: 'deck:diff-notation',
      code(node) {
        for (const line of node.children) {
          if (line.type !== 'element')
            continue
          for (let i = line.children.length - 1; i >= 0; i--) {
            const token = line.children[i]
            const text = token.type === 'element' ? token.children[0] : undefined
            if (text?.type !== 'text')
              continue
            const m = text.value.match(marker)
            if (!m)
              continue
            text.value = text.value.slice(0, m.index)
            this.addClassToHast(line, m[1] === '++' ? 'diff add' : 'diff remove')
            break
          }
        }
      },
    },
  ],
}))
