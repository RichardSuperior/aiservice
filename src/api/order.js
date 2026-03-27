import request from '../utils/request'

// 获取订单列表
export function getOrderList(params) {
  return request.get('/admin/order/list', { params })
}

// 获取订单详情
export function getOrderDetail(id) {
  return request.get(`/admin/order/detail/${id}`)
}

// 更新订单状态
export function updateOrderStatus(id, status) {
  return request.put('/admin/order/updateStatus', null, { params: { id, status } })
}

// 删除订单
export function deleteOrder(id) {
  return request.delete(`/admin/order/delete/${id}`)
}
