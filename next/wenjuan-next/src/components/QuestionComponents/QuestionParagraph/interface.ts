export type QuestionParagraphPropsType = {
  // 当前组件的ID
  componentId?: string
  // 当前组件的name
  name?: string
  // 标题内容
  text?: string
  // 是否居中
  isCenter?: boolean
  // 颜色
  color?: string
  // 是否加粗
  strong?: boolean

  // 属性变化时回调函数
  onChange?: (value: string) => void
  // 是否禁用
  disabled?: boolean
}

// 定义组件的一些默认值
export const QuestionParagraphDefaultProps: QuestionParagraphPropsType = {
  text: '段落文本',
  isCenter: false,
  strong: false,
  color: '#333'
}
