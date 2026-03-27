import request from '../utils/request'

// 获取服务列表
export function getProductList(params) {
  return request.get('/admin/product/list', { params })
}

// 获取服务详情
export function getProductDetail(id) {
  return request.get(`/admin/product/detail/${id}`)
}

// 添加服务
export function addProduct(data) {
  return request.post('/admin/product/add', data)
}

// 更新服务
export function updateProduct(data) {
  return request.put('/admin/product/update', data)
}

// 删除服务
export function deleteProduct(id) {
  return request.delete(`/admin/product/delete/${id}`)
}
