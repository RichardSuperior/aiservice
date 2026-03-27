<template>
  <div class="tutorial-edit">
    <el-card>
      <template #header>
        <span>{{ isEdit ? '编辑教程' : '添加教程' }}</span>
      </template>

      <el-form 
        :model="form" 
        :rules="rules" 
        ref="formRef" 
        label-width="100px"
        style="max-width: 800px;"
      >
        <el-form-item label="教程标题" prop="title">
          <el-input v-model="form.title" placeholder="请输入教程标题" />
        </el-form-item>

        <el-form-item label="封面图片" prop="coverImage">
          <el-input v-model="form.coverImage" placeholder="请输入封面图片链接">
            <template #append>
              <el-upload
                class="upload-btn"
                action=""
                :auto-upload="false"
                :on-change="handleImageUpload"
                :show-file-list="false"
                accept="image/*"
              >
                <el-button type="primary">点击上传</el-button>
              </el-upload>
            </template>
          </el-input>
          <el-image 
            v-if="form.coverImage" 
            :src="form.coverImage" 
            style="width: 200px; height: 150px; margin-top: 10px;" 
            fit="cover"
          />
        </el-form-item>

        <el-form-item label="排序" prop="sortOrder">
          <el-input-number v-model="form.sortOrder" :min="0" />
        </el-form-item>

        <el-form-item label="状态" prop="status">
          <el-radio-group v-model="form.status">
            <el-radio-button :label="1">上架</el-radio-button>
            <el-radio-button :label="0">下架</el-radio-button>
          </el-radio-group>
        </el-form-item>

        <el-form-item label="教程内容" prop="content">
          <el-input 
            v-model="form.content" 
            type="textarea" 
            :rows="15"
            placeholder="请输入教程内容，支持HTML标签"
          />
        </el-form-item>

        <el-form-item>
          <el-button type="primary" @click="handleSubmit" :loading="submitting">
            {{ isEdit ? '保存修改' : '立即创建' }}
          </el-button>
          <el-button @click="$router.back()">返回</el-button>
        </el-form-item>
      </el-form>
    </el-card>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { getTutorialDetail, addTutorial, updateTutorial } from '../api/tutorial'
import { uploadFile } from '../api/upload'

const route = useRoute()
const router = useRouter()

const formRef = ref(null)
const submitting = ref(false)

const isEdit = computed(() => !!route.params.id)

const form = ref({
  title: '',
  coverImage: '',
  sortOrder: 0,
  status: 1,
  content: ''
})

const rules = {
  title: [
    { required: true, message: '请输入教程标题', trigger: 'blur' },
    { min: 2, max: 200, message: '长度在2-200个字符', trigger: 'blur' }
  ],
  content: [
    { required: true, message: '请输入教程内容', trigger: 'blur' }
  ]
}

const fetchDetail = async () => {
  if (!isEdit.value) return
  try {
    const res = await getTutorialDetail(route.params.id)
    form.value = res
  } catch (error) {
    console.error('获取教程详情失败:', error)
  }
}

const handleImageUpload = async (file) => {
  try {
    const res = await uploadFile(file.raw)
    form.value.coverImage = res
    ElMessage.success('上传成功')
  } catch (error) {
    console.error('上传失败:', error)
    ElMessage.error('上传失败，请重试')
  }
}

const handleSubmit = async () => {
  const valid = await formRef.value.validate().catch(() => false)
  if (!valid) return

  submitting.value = true
  try {
    if (isEdit.value) {
      await updateTutorial({ ...form.value, id: route.params.id })
      ElMessage.success('修改成功')
    } else {
      await addTutorial(form.value)
      ElMessage.success('创建成功')
    }
    router.push('/tutorials')
  } catch (error) {
    console.error('提交失败:', error)
  } finally {
    submitting.value = false
  }
}

onMounted(() => {
  fetchDetail()
})
</script>

<style scoped>
.tutorial-edit {
  max-width: 1000px;
  margin: 0 auto;
}
</style>
