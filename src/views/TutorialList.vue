<template>
  <div class="tutorial-list">
    <el-card>
      <template #header>
        <div class="card-header">
          <span>教程列表</span>
          <el-button type="primary" @click="$router.push('/tutorial/add')">
            <el-icon><Plus /></el-icon>添加教程
          </el-button>
        </div>
      </template>

      <el-table :data="tutorials" v-loading="loading" stripe>
        <el-table-column prop="id" label="ID" width="60" />
        <el-table-column label="封面" width="100">
          <template #default="{ row }">
            <el-image :src="row.coverImage" style="width: 80px; height: 60px;" fit="cover" />
          </template>
        </el-table-column>
        <el-table-column prop="title" label="标题" />
        <el-table-column prop="viewCount" label="浏览量" width="100" />
        <el-table-column prop="status" label="状态" width="80">
          <template #default="{ row }">
            <el-tag :type="row.status === 1 ? 'success' : 'info'">
              {{ row.status === 1 ? '上架' : '下架' }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="sortOrder" label="排序" width="80" />
        <el-table-column prop="createTime" label="创建时间" width="160" />
        <el-table-column label="操作" width="150" fixed="right">
          <template #default="{ row }">
            <el-button type="primary" link @click="handleEdit(row)">编辑</el-button>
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
import { useRouter } from 'vue-router'
import { ElMessage, ElMessageBox } from 'element-plus'
import { Plus } from '@element-plus/icons-vue'
import { getTutorialList, deleteTutorial } from '../api/tutorial'

const router = useRouter()
const loading = ref(false)
const tutorials = ref([])
const page = ref({
  current: 1,
  size: 10,
  total: 0
})

const fetchTutorials = async () => {
  loading.value = true
  try {
    const res = await getTutorialList({
      current: page.value.current,
      size: page.value.size
    })
    tutorials.value = res.list
    page.value.total = res.total
  } catch (error) {
    console.error('获取教程列表失败:', error)
  } finally {
    loading.value = false
  }
}

const handleEdit = (row) => {
  router.push(`/tutorial/edit/${row.id}`)
}

const handleDelete = (row) => {
  ElMessageBox.confirm(
    `确定要删除教程 "${row.title}" 吗？`,
    '提示',
    {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning'
    }
  ).then(async () => {
    try {
      await deleteTutorial(row.id)
      ElMessage.success('删除成功')
      fetchTutorials()
    } catch (error) {
      console.error('删除失败:', error)
    }
  })
}

const handleSizeChange = (val) => {
  page.value.size = val
  fetchTutorials()
}

const handleCurrentChange = (val) => {
  page.value.current = val
  fetchTutorials()
}

onMounted(() => {
  fetchTutorials()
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
