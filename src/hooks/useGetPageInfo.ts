import { useSelector } from 'react-redux'
import { RootState } from '../store'
/**
 * 使用useGetPageInfo钩子来获取页面信息
 *
 * 此钩子通过React Redux的useSelector函数来从Redux存储中选择页面信息
 *
 * @returns {any} 返回从Redux存储中获取的页面信息这部分代码的作用是定义了一个名为useGetPageInfo的钩子
 * 它用于从应用的Redux状态树中选取页面信息并返回这部分代码不涉及任何参数或复杂逻辑，因此不需要额外的注释
 */
const useGetPageInfo = () => {
  const pageInfo = useSelector((state: RootState) => state.pageInfo)
  return pageInfo
}

export default useGetPageInfo
