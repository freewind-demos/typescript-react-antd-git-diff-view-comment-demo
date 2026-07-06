import {DiffModeEnum, DiffView} from '@git-diff-view/react'
import {Card, Space, Typography} from 'antd'
import {FC, useEffect, useState} from 'react'
import {buildDiffFile} from './buildDiffFile'
import {ReviewWidgetLine} from './ReviewWidgetLine'
import {SavedReviewExtendLine} from './SavedReviewExtendLine'
import {appendReviewExtendData, type ReviewExtendData} from './reviewExtend'
import {newCounterSource, oldCounterSource} from './sampleSource'
import '@git-diff-view/react/styles/diff-view.css'

const App: FC = () => {
    const [extendData, setExtendData] = useState<ReviewExtendData>({
        oldFile: {},
        newFile: {},
    })

    const diffFile = buildDiffFile({
        oldContent: oldCounterSource,
        newContent: newCounterSource,
    })

    const saveReview = (
        side: Parameters<typeof appendReviewExtendData>[1],
        lineNumber: number,
        text: string,
    ) => {
        setExtendData((prev) => appendReviewExtendData(prev, side, lineNumber, text))
    }

    useEffect(() => {
        const removeWrapperClasses = () => {
            document
                .querySelectorAll('.diff-line-widget-wrapper, .diff-line-extend-wrapper')
                .forEach((element) => {
                    const list = element.classList
                    list.remove('diff-line-widget-wrapper')
                    list.remove('diff-line-extend-wrapper')
                })
        }

        removeWrapperClasses()

        const observer = new MutationObserver(() => {
            removeWrapperClasses()
        })

        observer.observe(document.body, {
            childList: true,
            subtree: true,
            attributes: true,
            attributeFilter: ['class'],
        })

        return () => {
            observer.disconnect()
        }
    }, [])

    return (
        <div style={{padding: 24, maxWidth: 960, margin: '0 auto'}}>
            <Card title="Comment Demo">
                <Space direction="vertical" size="middle" style={{width: '100%'}}>
                    <Typography.Paragraph type="secondary">
                        只演示 comment。点代码行上的 comment 入口，输入内容并保存；comment 会挂到对应行下方。
                    </Typography.Paragraph>

                    <DiffView
                        diffFile={diffFile}
                        diffViewMode={DiffModeEnum.Unified}
                        diffViewTheme="light"
                        diffViewHighlight
                        diffViewWrap={false}
                        diffViewAddWidget
                        extendData={extendData}
                        onAddWidgetClick={() => undefined /* custom action handler */}
                        renderWidgetLine={({side, lineNumber, onClose}) => (
                            <ReviewWidgetLine
                                onSave={(text) => saveReview(side, lineNumber, text)}
                                onClose={onClose}
                            />
                        )}
                        renderExtendLine={({data}) => <SavedReviewExtendLine data={data}/>}
                    />
                </Space>
            </Card>
        </div>
    )
}

export default App
