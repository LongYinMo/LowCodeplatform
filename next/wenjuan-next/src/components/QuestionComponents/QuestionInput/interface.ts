export type QuestionInputPropsType = {
  // 当前组件的ID
  componentId?: string
  // 当前组件的name
  name?: string
  // 输入框标题
  title?: string
  // 输入框提示
  placeholder?: string
  // 输入框类型
  inputType?: 'text' | 'textArea'
  // 文本域行高
  textAreaRows?: number

  // 属性变化时回调函数
  onChange?: (value: string) => void
  // 是否禁用
  disabled?: boolean
}

export const QuestionInputDefaultProps: QuestionInputPropsType = {
  title: '输入框标题',
  placeholder: '请输入内容',
  inputType: 'text',
  textAreaRows: 3
}
