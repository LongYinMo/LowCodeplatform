export type QuestionTitlePropsType = {
  // 当前组件的ID
  componentId?: string
  // 当前组件的name
  name?: string
  // 标题内容
  text?: string
  // 标题级别
  level?: 1 | 2 | 3 | 4 | 5
  // 是否居中
  isCenter?: boolean
  // 颜色
  color?: string

  // 属性变化时回调函数
  onChange?: (value: string) => void
  // 是否禁用
  disabled?: boolean
}

// 定义组件的一些默认值
export const QuestionTitleDefaultProps: QuestionTitlePropsType = {
  text: '一行标题',
  level: 1,
  isCenter: false,
  color: '#333'
}
