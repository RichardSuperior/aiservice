import request from '../utils/request'

// 获取教程列表
export function getTutorialList(params) {
  return request.get('/admin/tutorial/list', { params })
}

// 获取教程详情
export function getTutorialDetail(id) {
  return request.get(`/admin/tutorial/detail/${id}`)
}

// 添加教程
export function addTutorial(data) {
  return request.post('/admin/tutorial/add', data)
}

// 更新教程
export function updateTutorial(data) {
  return request.put('/admin/tutorial/update', data)
}

// 删除教程
export function deleteTutorial(id) {
  return request.delete(`/admin/tutorial/delete/${id}`)
}
