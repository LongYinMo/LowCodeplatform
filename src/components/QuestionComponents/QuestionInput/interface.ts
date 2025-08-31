export type QuestionInputPropsType = {
  // 输入框标题
  title?: string
  // 输入框提示
  placeholder?: string
  // 输入框类型
  inputType?: 'text' | 'textArea'
  // 文本域行高
  textAreaRows?: number

  // 属性变化时回调函数
  onChange?: (value: QuestionInputPropsType) => void
  // 是否禁用
  disabled?: boolean
}

export const QuestionInputDefaultProps: QuestionInputPropsType = {
  title: '输入框标题',
  placeholder: '请输入内容',
  inputType: 'text',
  textAreaRows: 3
}
