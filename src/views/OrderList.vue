<template>
  <div class="order-list">
    <el-card>
      <template #header>
        <div class="card-header">
          <span>订单管理</span>
          <el-radio-group v-model="filterStatus" @change="handleFilterChange">
            <el-radio-button :label="null">全部</el-radio-button>
            <el-radio-button :label="0">待处理</el-radio-button>
            <el-radio-button :label="1">已处理</el-radio-button>
            <el-radio-button :label="2">已完成</el-radio-button>
          </el-radio-group>
        </div>
      </template>

      <el-table :data="orders" v-loading="loading" stripe>
        <el-table-column prop="id" label="订单号" width="80" />
        <el-table-column prop="userName" label="客户姓名" width="100" />
        <el-table-column prop="phone" label="联系电话" width="130" />
        <el-table-column prop="serviceName" label="服务名称" />
        <el-table-column prop="remark" label="备注" show-overflow-tooltip />
        <el-table-column prop="createTime" label="创建时间" width="160" />
        <el-table-column prop="status" label="状态" width="100">
          <template #default="{ row }">
            <el-tag :type="getStatusType(row.status)">
              {{ getStatusText(row.status) }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="150" fixed="right">
          <template #default="{ row }">
            <el-dropdown @command="(cmd) => handleStatusChange(row, cmd)">
              <el-button type="primary" link>
                修改状态<el-icon class="el-icon--right"><ArrowDown /></el-icon>
              </el-button>
              <template #dropdown>
                <el-dropdown-menu>
                  <el-dropdown-item :command="0" :disabled="row.status === 0">设为待处理</el-dropdown-item>
                  <el-dropdown-item :command="1" :disabled="row.status === 1">设为已处理</el-dropdown-item>
                  <el-dropdown-item :command="2" :disabled="row.status === 2">设为已完成</el-dropdown-item>
                </el-dropdown-menu>
              </template>
            </el-dropdown>
            <el-button type="danger" link @click="handleDelete(row)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>

      <div class="pagination">
        <el-pagination
          v-model:current-page="page.current"
          v-model:page-size="page.size"
          :total="page.total"
          :page-sizes="[10, 20, 50]"
          layout="total, sizes, prev, pager, next"
          @size-change="handleSizeChange"
          @current-change="handleCurrentChange"
        />
      </div>
    </el-card>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { ArrowDown } from '@element-plus/icons-vue'
import { getOrderList, updateOrderStatus, deleteOrder } from '../api/order'

const loading = ref(false)
const orders = ref([])
const filterStatus = ref(null)
const page = ref({
  current: 1,
  size: 10,
  total: 0
})

const getStatusType = (status) => {
  const types = { 0: 'warning', 1: 'primary', 2: 'success' }
  return types[status] || 'info'
}

const getStatusText = (status) => {
  const texts = { 0: '待处理', 1: '已处理', 2: '已完成' }
  return texts[status] || '未知'
}

const fetchOrders = async () => {
  loading.value = true
  try {
    const params = {
      current: page.value.current,
      size: page.value.size
    }
    if (filterStatus.value !== null) {
      params.status = filterStatus.value
    }
    const res = await getOrderList(params)
    orders.value = res.list
    page.value.total = res.total
  } catch (error) {
    console.error('获取订单列表失败:', error)
  } finally {
    loading.value = false
  }
}

const handleFilterChange = () => {
  page.value.current = 1
  fetchOrders()
}

const handleStatusChange = async (row, status) => {
  try {
    await updateOrderStatus(row.id, status)
    ElMessage.success('状态更新成功')
    fetchOrders()
  } catch (error) {
    console.error('更新状态失败:', error)
  }
}

const handleDelete = (row) => {
  ElMessageBox.confirm(
    `确定要删除订单 #${row.id} 吗？`,
    '提示',
    {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning'
    }
  ).then(async () => {
    try {
      await deleteOrder(row.id)
      ElMessage.success('删除成功')
      fetchOrders()
    } catch (error) {
      console.error('删除失败:', error)
    }
  })
}

const handleSizeChange = (val) => {
  page.value.size = val
  fetchOrders()
}

const handleCurrentChange = (val) => {
  page.value.current = val
  fetchOrders()
}

onMounted(() => {
  fetchOrders()
})
</script>

<style scoped>
.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.pagination {
  margin-top: 20px;
  display: flex;
  justify-content: flex-end;
}
</style>
