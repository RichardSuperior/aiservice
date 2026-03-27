<template>
  <div class="dashboard">
    <!-- 统计卡片 -->
    <div class="stat-cards">
      <div class="stat-card">
        <div class="stat-icon" style="background: #409EFF;">
          <el-icon size="32" color="#fff"><Goods /></el-icon>
        </div>
        <div class="stat-info">
          <div class="stat-value">{{ stats.productCount }}</div>
          <div class="stat-label">服务数量</div>
        </div>
      </div>
      <div class="stat-card">
        <div class="stat-icon" style="background: #67C23A;">
          <el-icon size="32" color="#fff"><Document /></el-icon>
        </div>
        <div class="stat-info">
          <div class="stat-value">{{ stats.tutorialCount }}</div>
          <div class="stat-label">教程数量</div>
        </div>
      </div>
      <div class="stat-card">
        <div class="stat-icon" style="background: #E6A23C;">
          <el-icon size="32" color="#fff"><List /></el-icon>
        </div>
        <div class="stat-info">
          <div class="stat-value">{{ stats.orderCount }}</div>
          <div class="stat-label">订单数量</div>
        </div>
      </div>
      <div class="stat-card">
        <div class="stat-icon" style="background: #F56C6C;">
          <el-icon size="32" color="#fff"><Timer /></el-icon>
        </div>
        <div class="stat-info">
          <div class="stat-value">{{ stats.pendingOrderCount }}</div>
          <div class="stat-label">待处理订单</div>
        </div>
      </div>
    </div>

    <!-- 快捷操作 -->
    <el-card class="quick-actions">
      <template #header>
        <span>快捷操作</span>
      </template>
      <div class="action-btns">
        <el-button type="primary" @click="$router.push('/product/add')">
          <el-icon><Plus /></el-icon>添加服务
        </el-button>
        <el-button type="success" @click="$router.push('/tutorial/add')">
          <el-icon><Plus /></el-icon>添加教程
        </el-button>
        <el-button type="warning" @click="$router.push('/orders')">
          <el-icon><List /></el-icon>查看订单
        </el-button>
      </div>
    </el-card>

    <!-- 最新订单 -->
    <el-card class="latest-orders">
      <template #header>
        <span>最新订单</span>
        <el-button text @click="$router.push('/orders')">查看全部</el-button>
      </template>
      <el-table :data="latestOrders" v-loading="loading">
        <el-table-column prop="id" label="订单号" width="80" />
        <el-table-column prop="userName" label="客户姓名" width="100" />
        <el-table-column prop="phone" label="联系电话" width="130" />
        <el-table-column prop="serviceName" label="服务名称" />
        <el-table-column prop="createTime" label="创建时间" width="160" />
        <el-table-column prop="status" label="状态" width="100">
          <template #default="{ row }">
            <el-tag :type="getStatusType(row.status)">
              {{ getStatusText(row.status) }}
            </el-tag>
          </template>
        </el-table-column>
      </el-table>
    </el-card>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { Goods, Document, List, Timer, Plus } from '@element-plus/icons-vue'
import { getProductList } from '../api/product'
import { getTutorialList } from '../api/tutorial'
import { getOrderList } from '../api/order'

const loading = ref(false)
const stats = ref({
  productCount: 0,
  tutorialCount: 0,
  orderCount: 0,
  pendingOrderCount: 0
})
const latestOrders = ref([])

const getStatusType = (status) => {
  const types = { 0: 'warning', 1: 'primary', 2: 'success' }
  return types[status] || 'info'
}

const getStatusText = (status) => {
  const texts = { 0: '待处理', 1: '已处理', 2: '已完成' }
  return texts[status] || '未知'
}

const fetchData = async () => {
  loading.value = true
  try {
    const [products, tutorials, orders] = await Promise.all([
      getProductList({ current: 1, size: 1 }),
      getTutorialList({ current: 1, size: 1 }),
      getOrderList({ current: 1, size: 5 })
    ])
    
    stats.value.productCount = products.total || 0
    stats.value.tutorialCount = tutorials.total || 0
    stats.value.orderCount = orders.total || 0
    stats.value.pendingOrderCount = orders.list?.filter(o => o.status === 0).length || 0
    
    latestOrders.value = orders.list || []
  } catch (error) {
    console.error('获取数据失败:', error)
  } finally {
    loading.value = false
  }
}

onMounted(() => {
  fetchData()
})
</script>

<style scoped>
.dashboard {
  padding: 0;
}

.stat-cards {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
  margin-bottom: 20px;
}

.stat-card {
  background: #fff;
  border-radius: 8px;
  padding: 20px;
  display: flex;
  align-items: center;
  gap: 15px;
  box-shadow: 0 2px 12px rgba(0,0,0,0.05);
}

.stat-icon {
  width: 60px;
  height: 60px;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.stat-value {
  font-size: 28px;
  font-weight: bold;
  color: #333;
}

.stat-label {
  font-size: 14px;
  color: #999;
  margin-top: 5px;
}

.quick-actions {
  margin-bottom: 20px;
}

.action-btns {
  display: flex;
  gap: 15px;
}

.latest-orders :deep(.el-card__header) {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

@media (max-width: 1200px) {
  .stat-cards {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 768px) {
  .stat-cards {
    grid-template-columns: 1fr;
  }
}
</style>
