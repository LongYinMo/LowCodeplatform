export type QuestionDatePickerPropsType = {
  // 输入框标题
  title?: string
  // 输入框提示
  placeholder?: string
  // 输入框类型
  type?: 'date' | 'datetime' | 'month' | 'time' | 'week'
  // 输入框格式
  format?: string

  // 属性变化时回调函数
  onChange?: (value: QuestionDatePickerPropsType) => void
  // 是否禁用
  disabled?: boolean
}

// 设置默认的属性
export const QuestionDatePickerDefaultProps: QuestionDatePickerPropsType = {
  title: '日期选择',
  placeholder: '请选择日期',
  type: 'date',
  format: 'YYYY-MM-DD'
}
