export type QuestionDatePickerPropsType = {
  // 当前组件的ID
  componentId?: string
  // 当前组件的name
  name?: string
  // 标题
  title?: string
  // 占位符
  placeholder?: string
  // 日期选择器类型
  type?: 'date' | 'week' | 'month' | 'quarter' | 'year'
  // 日期格式
  format?: string

  // 属性变化时回调函数
  onChange?: (value: string) => void
  // 是否禁用
  disabled?: boolean
}

// 定义组件的一些默认值
export const QuestionDatePickerDefaultProps: QuestionDatePickerPropsType = {
  title: '日期选择',
  placeholder: '请选择日期',
  type: 'date',
  format: 'YYYY-MM-DD'
}
