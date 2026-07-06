// 引入 React FC 类型。
import {FC, useEffect, useRef} from 'react'
import {Alert, Flex} from "antd";
import {removeClassFromAncestorChain} from './removeClassFromAncestorChain'

// SavedReviewExtendLine 组件 props。
export type SavedReviewExtendLineProps = {
    // 当前行已保存的 review 文案列表。
    data: string[]
}

// 用库原生 extend 行渲染已保存 review，视觉上与 diff 一体。
export const SavedReviewExtendLine: FC<SavedReviewExtendLineProps> = ({data}) => {
    const rootRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        removeClassFromAncestorChain(rootRef.current, 'diff-line-extend-wrapper')
    }, [])

    // 无数据时不渲染 extend 行内容。
    if (!data.length) {
        return null
    }

    // 渲染贴近 GitHub inline comment 的条状区域。
    return (
        <div ref={rootRef}>
            <Flex vertical gap={"small"} style={{margin: '8px 0'}}>
                {data.map((text, index) => (
                    <Alert type={"success"} key={index} title={text} showIcon/>
                ))}
            </Flex>
        </div>
    )
}
