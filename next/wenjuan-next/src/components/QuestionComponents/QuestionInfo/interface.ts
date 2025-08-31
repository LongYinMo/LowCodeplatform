export type QuestionInfoPropsType = {
  // 当前组件的ID
  componentId?: string
  // 当前组件的name
  name?: string
  // 标题内容
  title?: string
  // 标题级别
  titleLevel?: 1 | 2 | 3 | 4 | 5
  // 是否居中
  titleIsCenter?: boolean
  // 颜色
  titleColor?: string
  // 内容
  text?: string
  // 是否居中
  textIsCenter?: boolean
  // 颜色
  textColor?: string
  // 是否加粗
  textStrong?: boolean
  // 距离标题距离
  textMarginTop?: number

  // 属性变化时回调函数
  onChange?: (value: string) => void
  // 是否禁用
  disabled?: boolean
}

// 定义组件的一些默认值
export const QuestionInfoDefaultProps: QuestionInfoPropsType = {
  title: '一行标题',
  titleLevel: 1,
  titleIsCenter: true,
  titleColor: '#000000',

  text: '段落文本',
  textIsCenter: true,
  textColor: '#000000',
  textStrong: false,
  textMarginTop: 10
}
