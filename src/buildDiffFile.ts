import { generateDiffFile } from '@git-diff-view/file'
import type { DiffFile } from '@git-diff-view/file'

export type BuildDiffFileOptions = {
  oldContent: string
  newContent: string
}

export const buildDiffFile = ({
  oldContent,
  newContent,
}: BuildDiffFileOptions): DiffFile => {
  const file = generateDiffFile(
    'Counter.tsx',
    oldContent,
    'Counter.tsx',
    newContent,
    'tsx',
    'tsx',
  )

  file.initTheme('light')
  file.init()
  file.buildSplitDiffLines()
  file.buildUnifiedDiffLines()

  return file
}
